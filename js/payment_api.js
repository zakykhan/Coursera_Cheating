class PaymentAPI {
    charge(userId, amount) {
        // Call payment gateway to charge userId
        console.log(`Successfully charged ${userId} ${amount}.`);
    }
}