import React, { createContext, useContext, useState, useEffect } from "react";
import { db } from "./firebaseConfig"; // Adjust path if needed
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc } from "firebase/firestore";

const NotificationContext = createContext();

export function useNotification() {
  return useContext(NotificationContext);
}

export function NotificationProvider({ children, currentUserId }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!currentUserId) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    const notificationsCol = collection(db, "notifications");
    const q = query(
      notificationsCol,
      where("toUser", "==", currentUserId),
      orderBy("timestamp", "desc")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notifList = [];
      let unread = 0;
      snapshot.forEach((docSnap) => {
        const notif = { id: docSnap.id, ...docSnap.data() };
        notifList.push(notif);
        if (!notif.read) unread++;
      });
      setNotifications(notifList);
      setUnreadCount(unread);
    });
    return unsubscribe;
  }, [currentUserId]);

  const markAsRead = async (id) => {
    const notifDoc = doc(db, "notifications", id);
    await updateDoc(notifDoc, { read: true });
  };

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
}
