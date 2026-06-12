// sidebarConfigPOS.js

export const sidebarConfig = [

  {
    type: "link",
    label: "Dashboard",
    icon: "fa fa-dashboard",
    href: (routes) => `${routes.novacrm}/dashboard/main`,
    roles: []
  },

  {
    type: "submenu",
    label: "Users",
    icon: "fa fa-users",
    roles: [],
    items: [
      { label: "All Users", href: (routes) => `${routes.novacrm}/appusers/list`, roles: [] },
      { label: "Add User", href: (routes) => `${routes.novacrm}/appusers/profile`, roles: [] },
    ],
  },

  {
    type: "submenu",
    label: "Wallets",
    icon: "fa fa-credit-card",
    roles: [],
    items: [
      { label: "All Wallets", href: (routes) => `${routes.novacrm}/wallets/list`, roles: [] },
      { label: "Create Wallet", href: (routes) => `${routes.novacrm}/wallets/profile`, roles: [] },
    ],
  },

  {
    type: "submenu",
    label: "Transactions",
    icon: "fa fa-exchange",
    roles: [],
    items: [
      { label: "Deposit history", href: (routes) => `${routes.novacrm}/smartpayments/list`, roles: [] },
      { label: "Deposit requests", href: (routes) => `${routes.novacrm}/smartpaymentrequests/list`, roles: [] },
      { label: "All Transactions", href: (routes) => `${routes.novacrm}/transactions/list`, roles: [] },
      { label: "New Transaction", href: (routes) => `${routes.novacrm}/transactions/profile`, roles: [] },
    ],
  },

  {
    type: "submenu",
    label: "Notifications",
    icon: "fa fa-bell",
    roles: [],
    items: [
      { label: "All messages", href: (routes) => `${routes.novacrm}/smartmessages/list`, roles: [] },
      { label: "Message templates", href: (routes) => `${routes.novacrm}/smartmessagetemplates/list`, roles: [] },
    ],
  },

  {
    type: "submenu",
    label: "Settings",
    icon: "fa fa-cogs",
    roles: [],
    items: [
      { label: "Exchange Rates", href: (routes) => `${routes.novacrm}/currencies/list`, roles: [] },
      { label: "System Users", href: (routes) => `${routes.novacrm}/systemusers/list`, roles: [] },
    ],
  }

];
