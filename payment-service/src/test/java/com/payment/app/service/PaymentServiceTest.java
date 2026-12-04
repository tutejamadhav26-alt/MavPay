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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;

    @Mock
    private CardRepository cardRepository;

    @Mock
    private MessageRepository messageRepository;

    @InjectMocks
    private PaymentService paymentService;

    private Payment pendingPayment;

    @BeforeEach
    void setUp() {
        pendingPayment = new Payment();
        pendingPayment.setId("1");
        pendingPayment.setTransactionId("TXN-TEST1234");
        pendingPayment.setAmount(100.0);
        pendingPayment.setCurrency("INR");
        pendingPayment.setEmail("test@example.com");
        pendingPayment.setDescription("Test payment");
        pendingPayment.setStatus(PaymentStatus.PENDING);
        pendingPayment.setCreatedAt(LocalDateTime.now());
        pendingPayment.setUpdatedAt(LocalDateTime.now());
    }

    @Test
    void initiatePayment_createsCompletedPaymentWithTransactionId() {
        PaymentRequest request = new PaymentRequest();
        request.setEmail("customer@example.com");
        request.setAmount(250.50);
        request.setCurrency("INR");
        request.setDescription("Premium plan");

        when(paymentRepository.save(any(Payment.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(messageRepository.save(any(MessageNotification.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Payment result = paymentService.initiatePayment(request);

        assertEquals(PaymentStatus.COMPLETED, result.getStatus());
        assertEquals("INR", result.getCurrency());
        assertNotNull(result.getTransactionId());
        assertTrue(result.getTransactionId().startsWith("TXN-"));

        ArgumentCaptor<Payment> captor = ArgumentCaptor.forClass(Payment.class);
        verify(paymentRepository).save(captor.capture());
        assertEquals("customer@example.com", captor.getValue().getEmail());
        verify(messageRepository).save(any(MessageNotification.class));
    }

    @Test
    void processPayment_successMarksCompleted() {
        when(paymentRepository.findByTransactionId("TXN-TEST1234")).thenReturn(Optional.of(pendingPayment));
        when(paymentRepository.save(any(Payment.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Payment result = paymentService.processPayment("TXN-TEST1234", true);

        assertEquals(PaymentStatus.COMPLETED, result.getStatus());
    }

    @Test
    void processPayment_failureMarksFailed() {
        when(paymentRepository.findByTransactionId("TXN-TEST1234")).thenReturn(Optional.of(pendingPayment));
        when(paymentRepository.save(any(Payment.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Payment result = paymentService.processPayment("TXN-TEST1234", false);

        assertEquals(PaymentStatus.FAILED, result.getStatus());
    }

    @Test
    void refundPayment_completedPaymentBecomesRefundedAndRestoresCardLimit() {
        pendingPayment.setStatus(PaymentStatus.COMPLETED);
        Card card = new Card("Basic Debit Card", "4111 2222 3333 4444", 1000.0, "test@example.com");

        when(paymentRepository.findByTransactionId("TXN-TEST1234")).thenReturn(Optional.of(pendingPayment));
        when(paymentRepository.save(any(Payment.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(cardRepository.findAll()).thenReturn(List.of(card));
        when(messageRepository.save(any(MessageNotification.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Payment result = paymentService.refundPayment("TXN-TEST1234");

        assertEquals(PaymentStatus.REFUNDED, result.getStatus());
        assertEquals(1100.0, card.getLimit());
        verify(cardRepository).save(card);
        verify(messageRepository).save(any(MessageNotification.class));
    }

    @Test
    void refundPayment_alreadyRefundedThrowsException() {
        pendingPayment.setStatus(PaymentStatus.REFUNDED);
        when(paymentRepository.findByTransactionId("TXN-TEST1234")).thenReturn(Optional.of(pendingPayment));

        assertThrows(InvalidPaymentStateException.class,
                () -> paymentService.refundPayment("TXN-TEST1234"));
    }

    @Test
    void getPaymentByTransactionId_notFoundThrowsException() {
        when(paymentRepository.findByTransactionId("TXN-MISSING")).thenReturn(Optional.empty());

        assertThrows(PaymentNotFoundException.class,
                () -> paymentService.getPaymentByTransactionId("TXN-MISSING"));
    }
}
