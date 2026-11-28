export {};

// Topic 9: Polymorphism — method overriding and interfaces

interface NotificationChannel {
  send(message: string): void;
}

class EmailNotification implements NotificationChannel {
  send(message: string): void {
    console.log(`Email notification: ${message}`);
  }
}

class SmsNotification implements NotificationChannel {
  send(message: string): void {
    console.log(`SMS notification: ${message}`);
  }
}

function notify(channel: NotificationChannel, message: string): void {
  channel.send(message);
}

const channels: NotificationChannel[] = [
  new EmailNotification(),
  new SmsNotification(),
];

for (const channel of channels) {
  notify(channel, "Build completed");
}

// Expected output:
// Email notification: Build completed
// SMS notification: Build completed
