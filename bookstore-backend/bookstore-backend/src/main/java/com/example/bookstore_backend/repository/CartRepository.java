package com.example.bookstore_backend.repository;

import com.example.bookstore_backend.model.Book;
import com.example.bookstore_backend.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartRepository extends JpaRepository<CartItem, Long> {
    Optional<CartItem> findByBook(Book book);


}

