package com.example.bookstore_backend.controller;

import com.example.bookstore_backend.model.Order;
import com.example.bookstore_backend.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/order")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/checkout")
    public ResponseEntity<Order> checkout(
            @RequestParam String customerName) {

        Order order = orderService.placeOrder(customerName);
        return ResponseEntity.ok(order);
    }

}
