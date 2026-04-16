const express = require('express');
const axios = require('axios');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const Order = require('../models/Order');  // Import the Order model

const router = express.Router();

const MERCHANT_KEY = "96434309-7796-489d-8924-ab56988a6076";
const MERCHANT_ID = "PGTESTPAYUAT86";

const MERCHANT_BASE_URL = "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay";
const MERCHANT_STATUS_URL = "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/status";

const redirectUrl = "http://localhost:5000/api/payment/status"; // Callback to backend
const successUrl = "http://localhost:3000/payment-success";
const failureUrl = "http://localhost:3000/payment-failure";

//  Create Payment Order
router.post('/create-order', async (req, res) => {
    const { name, mobileNumber, amount, userId, shippingDetails, items } = req.body;
    const orderId = uuidv4();

    const paymentPayload = {
        merchantId: MERCHANT_ID,
        merchantUserId: name,
        mobileNumber,
        amount: amount * 100,  // Convert amount to paise
        merchantTransactionId: orderId,
        redirectUrl: `${redirectUrl}?id=${orderId}&amount=${amount}&userId=${userId}`,
        redirectMode: 'POST',
        paymentInstrument: {
            type: 'PAY_PAGE'
        }
    };

    const payload = Buffer.from(JSON.stringify(paymentPayload)).toString('base64');
    const keyIndex = 1;
    const stringToSign = payload + '/pg/v1/pay' + MERCHANT_KEY;
    const sha256 = crypto.createHash('sha256').update(stringToSign).digest('hex');
    const checksum = sha256 + '###' + keyIndex;

    try {
        const response = await axios.post(MERCHANT_BASE_URL, {
            request: payload
        }, {
            headers: {
                'Content-Type': 'application/json',
                'X-VERIFY': checksum,
                accept: 'application/json'
            }
        });

        const redirectURL = response.data.data.instrumentResponse.redirectInfo.url;

        // Save order in database before redirecting to payment gateway
        const newOrder = new Order({
            userId,
            transactionId: orderId,
            amount,
            paymentMethod: "PhonePe",
            items,
            status: "Pending",
            shippingDetails,
            totalPrice: amount // Ensure totalPrice is set
        });

        await newOrder.save();

        res.status(200).json({ url: redirectURL });
    } catch (error) {
        console.error("Error initiating payment:", error.message);
        res.status(500).json({ error: "Failed to create payment" });
    }
});

// ✅ Payment Status Callback
router.post('/status', async (req, res) => {
    const merchantTransactionId = req.query.id;
    const amount = req.query.amount;
    const userId = req.query.userId;

    const keyIndex = 1;
    const stringToSign = `/pg/v1/status/${MERCHANT_ID}/${merchantTransactionId}` + MERCHANT_KEY;
    const sha256 = crypto.createHash('sha256').update(stringToSign).digest('hex');
    const checksum = sha256 + '###' + keyIndex;

    try {
        const response = await axios.get(`${MERCHANT_STATUS_URL}/${MERCHANT_ID}/${merchantTransactionId}`, {
            headers: {
                'Content-Type': 'application/json',
                'X-VERIFY': checksum,
                'X-MERCHANT-ID': MERCHANT_ID
            }
        });

        console.log("PhonePe Payment Status Response:", response.data);

        if (response.data.success === true) {
            // ✅ Save to database after successful payment
            const order = await Order.findOneAndUpdate(
                { transactionId: merchantTransactionId },
                { status: "Paid" },
                { new: true }
            );

            return res.redirect(`${successUrl}?transactionId=${merchantTransactionId}&amount=${amount}&paymentMethod=PhonePe`);
        } else {
            console.error("Payment Failed:", response.data.message || "No Message");
            return res.redirect(failureUrl);
        }
    } catch (error) {
        console.error("❌ Error during Payment Status check:", error);
        return res.redirect(failureUrl);
    }
});

module.exports = router;



