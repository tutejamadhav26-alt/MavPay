package com.payment.app.service;

import com.payment.app.dto.PaymentRequest;
import com.payment.app.exception.InvalidPaymentStateException;
import com.payment.app.exception.PaymentNotFoundException;
import com.payment.app.model.Card;
import com.payment.app.model.MessageNotification;
import com.payment.app.model.Payment;
import com.payment.app.model.PaymentStatus;
import com.payment.app.repository.CardRepository;
import com.payment.app.repository.MessageRepository;
import com.payment.app.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;

@Service
public class PaymentService {

    private static final String TRANSACTION_PREFIX = "TXN-";
    private static final String ALPHANUMERIC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    private final PaymentRepository paymentRepository;
    private final CardRepository cardRepository;
    private final MessageRepository messageRepository;
    private final SecureRandom secureRandom = new SecureRandom();

    public PaymentService(PaymentRepository paymentRepository,
                          CardRepository cardRepository,
                          MessageRepository messageRepository) {
        this.paymentRepository = paymentRepository;
        this.cardRepository = cardRepository;
        this.messageRepository = messageRepository;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAllByOrderByCreatedAtDesc();
    }

    public Payment getPaymentByTransactionId(String transactionId) {
        return paymentRepository.findByTransactionId(transactionId)
                .orElseThrow(() -> new PaymentNotFoundException(
                        "Payment not found for transaction ID: " + transactionId));
    }

    public Payment initiatePayment(PaymentRequest request) {
        LocalDateTime now = LocalDateTime.now();

        Payment payment = new Payment();
        payment.setTransactionId(generateTransactionId());
        payment.setAmount(request.getAmount());
        payment.setCurrency(normalizeCurrency(request.getCurrency()));
        payment.setEmail(request.getEmail());
        payment.setDescription(request.getDescription());
        payment.setStatus(PaymentStatus.COMPLETED); // Immediately complete transaction for instant flow
        payment.setCreatedAt(now);
        payment.setUpdatedAt(now);

        Payment savedPayment = paymentRepository.save(payment);

        // Record a transaction message notification
        messageRepository.save(new MessageNotification(
                "Money Transfer Initiated",
                "Amount INR " + String.format("%.2f", request.getAmount()) + " successfully processed for " + request.getEmail(),
                request.getEmail(),
                "TRANSACTION_ALERT"
        ));

        return savedPayment;
    }

    public Payment processPayment(String transactionId, boolean success) {
        Payment payment = getPaymentByTransactionId(transactionId);
        payment.setStatus(success ? PaymentStatus.COMPLETED : PaymentStatus.FAILED);
        payment.setUpdatedAt(LocalDateTime.now());
        return paymentRepository.save(payment);
    }

    public Payment refundPayment(String transactionId) {
        Payment payment = getPaymentByTransactionId(transactionId);

        if (payment.getStatus() == PaymentStatus.REFUNDED) {
            throw new InvalidPaymentStateException("Transaction " + transactionId + " is already refunded.");
        }

        payment.setStatus(PaymentStatus.REFUNDED);
        payment.setUpdatedAt(LocalDateTime.now());
        Payment updatedPayment = paymentRepository.save(payment);

        // 1. Refund logic: Add refunded amount back to user's card limit in MongoDB
        List<Card> allCards = cardRepository.findAll();
        for (Card card : allCards) {
            if (card.getHolder() != null && card.getHolder().equalsIgnoreCase(payment.getEmail())) {
                card.setLimit(card.getLimit() + payment.getAmount());
                cardRepository.save(card);
                break;
            }
        }

        // 2. Generate refund update message for messages page
        String msgBody = "Refund of INR " + String.format("%.2f", payment.getAmount()) +
                " for Transaction " + transactionId + " was processed successfully and added back to your card limit!";
        messageRepository.save(new MessageNotification(
                "Refund Approved & Restored",
                msgBody,
                payment.getEmail(),
                "REFUND_UPDATE"
        ));

        return updatedPayment;
    }

    private String generateTransactionId() {
        StringBuilder builder = new StringBuilder(TRANSACTION_PREFIX);
        for (int i = 0; i < 8; i++) {
            builder.append(ALPHANUMERIC.charAt(secureRandom.nextInt(ALPHANUMERIC.length())));
        }
        return builder.toString();
    }

    private String normalizeCurrency(String currency) {
        if (currency == null || currency.isBlank()) {
            return "INR";
        }
        return currency.toUpperCase(Locale.ROOT);
    }
}
