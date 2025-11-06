const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.sendDeadlineNotifications = functions.pubsub.schedule('every 24 hours').onRun(async (context) => {
  const db = admin.firestore();
  const assignmentsSnap = await db.collection('assignments').get();
  const now = new Date();

  assignmentsSnap.forEach(doc => {
    const data = doc.data();
    const dueDate = data.dueDate.toDate ? data.dueDate.toDate() : new Date(data.dueDate);

    // Check if assignment is due within 1 day
    if ((dueDate - now) < 24 * 60 * 60 * 1000 && (dueDate - now) > 0) {
      // Assuming data has assignedStudents: array of {email or uid}
      if (Array.isArray(data.assignedStudents)) {
        data.assignedStudents.forEach(student => {
          db.collection('notifications').add({
            toUser: student, // student's email or UID
            title: 'Assignment Due Soon!',
            message: `Your assignment '${data.title}' is due soon!`,
            timestamp: admin.firestore.FieldValue.serverTimestamp(),
            type: 'deadline',
            read: false
          });
        });
      }
    }
  });
});
