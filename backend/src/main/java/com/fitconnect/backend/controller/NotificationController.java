package com.fitconnect.backend.controller;

import com.fitconnect.backend.model.Notification;
import com.fitconnect.backend.service.NotificationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    @PostMapping
    public Notification createNotification(@RequestBody Notification notification) {
        return service.createNotification(notification);
    }

    @GetMapping("/user/{userId}")
    public List<Notification> getUserNotifications(@PathVariable String userId) {
        return service.getUserNotifications(userId);
    }

    @GetMapping("/user/{userId}/unread-count")
    public long getUnreadCount(@PathVariable String userId) {
        return service.getUnreadCount(userId);
    }

    @PutMapping("/{notificationId}/read")
    public Notification markAsRead(@PathVariable String notificationId) {
        return service.markAsRead(notificationId);
    }

    @PutMapping("/user/{userId}/read-all")
    public String markAllAsRead(@PathVariable String userId) {
        service.markAllAsRead(userId);
        return "All notifications marked as read";
    }

    @DeleteMapping("/{notificationId}")
    public String deleteNotification(@PathVariable String notificationId) {
        service.deleteNotification(notificationId);
        return "Notification deleted successfully";
    }
}