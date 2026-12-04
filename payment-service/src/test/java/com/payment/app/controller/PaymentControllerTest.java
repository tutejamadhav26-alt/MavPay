package com.payment.app.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.payment.app.dto.PaymentRequest;
import com.payment.app.model.Payment;
import com.payment.app.model.PaymentStatus;
import com.payment.app.service.PaymentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(PaymentController.class)
class PaymentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private PaymentService paymentService;

    private Payment payment;

    @BeforeEach
    void setUp() {
        payment = new Payment();
        payment.setId("id-123");
        payment.setTransactionId("TXN-12345678");
        payment.setAmount(500.0);
        payment.setCurrency("INR");
        payment.setEmail("harsh@test.com");
        payment.setDescription("Top-up");
        payment.setStatus(PaymentStatus.PENDING);
        payment.setCreatedAt(LocalDateTime.now());
        payment.setUpdatedAt(LocalDateTime.now());
    }

    @Test
    void getAllPayments_returnsList() throws Exception {
        when(paymentService.getAllPayments()).thenReturn(List.of(payment));

        mockMvc.perform(get("/api/payments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].transactionId").value("TXN-12345678"))
                .andExpect(jsonPath("$[0].amount").value(500.0));
    }

    @Test
    void getPayment_returnsPayment() throws Exception {
        when(paymentService.getPaymentByTransactionId("TXN-12345678")).thenReturn(payment);

        mockMvc.perform(get("/api/payments/TXN-12345678"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.transactionId").value("TXN-12345678"));
    }

    @Test
    void initiatePayment_createsPayment() throws Exception {
        PaymentRequest request = new PaymentRequest();
        request.setAmount(500.0);
        request.setEmail("harsh@test.com");
        request.setCurrency("INR");
        request.setDescription("Top-up");

        when(paymentService.initiatePayment(any(PaymentRequest.class))).thenReturn(payment);

        mockMvc.perform(post("/api/payments/initiate")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.transactionId").value("TXN-12345678"));
    }

    @Test
    void processPayment_updatesStatus() throws Exception {
        payment.setStatus(PaymentStatus.COMPLETED);
        when(paymentService.processPayment("TXN-12345678", true)).thenReturn(payment);

        mockMvc.perform(post("/api/payments/TXN-12345678/process")
                        .param("success", "true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("COMPLETED"));
    }

    @Test
    void refundPayment_updatesStatus() throws Exception {
        payment.setStatus(PaymentStatus.REFUNDED);
        when(paymentService.refundPayment("TXN-12345678")).thenReturn(payment);

        mockMvc.perform(post("/api/payments/TXN-12345678/refund"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("REFUNDED"));
    }
}
