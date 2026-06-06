package com.fitconnect.backend.service;

import com.fitconnect.backend.model.Notification;
import com.fitconnect.backend.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository repository;

    public NotificationService(NotificationRepository repository) {
        this.repository = repository;
    }

    public Notification createNotification(Notification notification) {
        notification.setCreatedAt(LocalDateTime.now());
        notification.setRead(false);
        return repository.save(notification);
    }

    public void createSimpleNotification(
            String userId,
            String senderId,
            String senderName,
            String type,
            String message,
            String postId
    ) {
        if (userId == null || senderId == null) return;
        if (userId.equals(senderId)) return;

        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setSenderId(senderId);
        notification.setSenderName(senderName);
        notification.setType(type);
        notification.setMessage(message);
        notification.setPostId(postId);
        notification.setRead(false);
        notification.setCreatedAt(LocalDateTime.now());

        repository.save(notification);
    }

    public List<Notification> getUserNotifications(String userId) {
        return repository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public long getUnreadCount(String userId) {
        return repository.countByUserIdAndReadFalse(userId);
    }

    public Notification markAsRead(String notificationId) {
        Notification notification = repository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        notification.setRead(true);
        return repository.save(notification);
    }

    public void markAllAsRead(String userId) {
        List<Notification> notifications = repository.findByUserIdOrderByCreatedAtDesc(userId);

        for (Notification notification : notifications) {
            notification.setRead(true);
        }

        repository.saveAll(notifications);
    }

    public void deleteNotification(String notificationId) {
        repository.deleteById(notificationId);
    }
}