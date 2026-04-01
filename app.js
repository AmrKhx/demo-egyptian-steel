/**
 * Egyptian Steel IT Helpdesk — Shared JS Utilities
 */

// Seed demo data on first load
(function seedDemoData() {
  // Seed admin user
  let users = JSON.parse(localStorage.getItem('es_users') || '[]');
  if (!users.find(u => u.email === 'admin@egyptiansteel.com')) {
    users.push({
      name: 'Admin User',
      email: 'admin@egyptiansteel.com',
      password: 'Admin@123',
      department: 'IT',
      employeeId: 'ES-001',
      phone: '+20 100 000 0001',
      role: 'admin'
    });
    localStorage.setItem('es_users', JSON.stringify(users));
  }

  // Seed demo tickets if none exist
  let tickets = JSON.parse(localStorage.getItem('es_tickets') || '[]');
  if (!tickets.length) {
    const demo = [
      {
        id: 'TKT-0001',
        subject: 'Cannot connect to company Wi-Fi',
        category: 'Network',
        location: 'Head Office — Cairo',
        description: 'My laptop suddenly stopped connecting to the office Wi-Fi network. Other devices on my desk connect fine.',
        priority: 'High',
        affectedUsers: 'Just me (1)',
        deviceType: 'Laptop',
        assetTag: 'ES-LP-0024',
        status: 'In Progress',
        submittedBy: 'admin@egyptiansteel.com',
        submittedByName: 'Admin User',
        department: 'IT',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        lastUpdate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        attachments: []
      },
      {
        id: 'TKT-0002',
        subject: 'Microsoft Office keeps crashing on startup',
        category: 'Software',
        location: 'Head Office — Cairo',
        description: 'Every time I open Excel or Word, the application crashes after about 30 seconds with an error message.',
        priority: 'Medium',
        affectedUsers: 'Just me (1)',
        deviceType: 'Desktop PC',
        assetTag: 'ES-PC-0101',
        status: 'Open',
        submittedBy: 'admin@egyptiansteel.com',
        submittedByName: 'Admin User',
        department: 'IT',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        lastUpdate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        attachments: ['screenshot_error.png']
      },
      {
        id: 'TKT-0003',
        subject: 'Printer not responding on 3rd floor',
        category: 'Hardware',
        location: 'Head Office — Cairo',
        description: 'The shared printer on the 3rd floor Finance section is not printing. It shows as offline in the print queue.',
        priority: 'Low',
        affectedUsers: 'Entire dept',
        deviceType: 'Printer',
        assetTag: 'ES-PR-003',
        status: 'Resolved',
        submittedBy: 'admin@egyptiansteel.com',
        submittedByName: 'Admin User',
        department: 'IT',
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        lastUpdate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        attachments: []
      }
    ];
    localStorage.setItem('es_tickets', JSON.stringify(demo));
  }
})();
