package com.payment.app.repository;

import com.payment.app.model.Payment;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends MongoRepository<Payment, String> {

    Optional<Payment> findByTransactionId(String transactionId);

    List<Payment> findAllByOrderByCreatedAtDesc();
}
