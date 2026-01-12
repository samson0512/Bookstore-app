package com.example.bookstore_backend.service;

import com.example.bookstore_backend.model.CartItem;
import com.example.bookstore_backend.model.Order;
import com.example.bookstore_backend.repository.CartRepository;
import com.example.bookstore_backend.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    public Order placeOrder(String customerName) {

        List<CartItem> cartItems = cartRepository.findAll();

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        double totalAmount = cartItems.stream()
                .mapToDouble(item ->
                        item.getBook().getPrice() * item.getQuantity())
                .sum();

        Order order = new Order();
        order.setCustomerName(customerName);
        order.setTotalAmount(totalAmount);

        orderRepository.save(order);   // ✅ save order
        cartRepository.deleteAll();    // ✅ clear cart

        return order;
    }

}
