// ============================================================
// db.js — Simulates MySQL via localStorage
// In real deployment: replace fetch() calls to your PHP API
// ============================================================

const DB = {
  init() {
    if (!localStorage.getItem('cafe_menu')) {
      localStorage.setItem('cafe_menu', JSON.stringify([
        { id:1, name:'Espresso',          category:'Coffee',    price:120, description:'Strong Italian coffee' },
        { id:2, name:'Cappuccino',         category:'Coffee',    price:160, description:'Espresso with steamed milk foam' },
        { id:3, name:'Cold Brew',          category:'Coffee',    price:180, description:'Slow-steeped cold coffee' },
        { id:4, name:'Masala Chai',        category:'Tea',       price:80,  description:'Spiced Indian tea with milk' },
        { id:5, name:'Green Tea',          category:'Tea',       price:100, description:'Refreshing Japanese green tea' },
        { id:6, name:'Croissant',          category:'Bakery',    price:140, description:'Buttery flaky pastry' },
        { id:7, name:'Chocolate Brownie',  category:'Dessert',   price:120, description:'Rich fudgy brownie' },
        { id:8, name:'Club Sandwich',      category:'Food',      price:220, description:'Triple-decker sandwich' },
        { id:9, name:'Veg Pasta',          category:'Food',      price:260, description:'Creamy penne with veggies' },
        { id:10,name:'Mango Smoothie',     category:'Beverages', price:150, description:'Fresh mango blended drink' },
      ]));
    }
    if (!localStorage.getItem('cafe_chefs')) {
      localStorage.setItem('cafe_chefs', JSON.stringify([
        { id:1, name:'Ravi Kumar',   specialty:'Italian Cuisine', experience:'8 years' },
        { id:2, name:'Priya Sharma', specialty:'Baked Goods',     experience:'5 years' },
        { id:3, name:'Arjun Nair',   specialty:'South Indian',    experience:'10 years' },
      ]));
    }
    if (!localStorage.getItem('cafe_reservations')) {
      localStorage.setItem('cafe_reservations', JSON.stringify([
        { seatid:1, name:'Ananya Singh', email:'ananya@example.com', phone:'9876543210', date:'2026-05-25', seatcount:2, time:'19:00', message:'Window seat please', status:'confirmed' },
        { seatid:2, name:'Rohan Mehta',  email:'rohan@example.com',  phone:'9123456789', date:'2026-05-22', seatcount:4, time:'20:00', message:'Birthday celebration',  status:'confirmed' },
        { seatid:3, name:'Kavya Reddy',  email:'kavya@example.com',  phone:'9988776655', date:'2026-05-28', seatcount:1, time:'10:00', message:'',                       status:'pending'   },
      ]));
      localStorage.setItem('cafe_next_id', '4');
    }
  },
  getMenu()         { return JSON.parse(localStorage.getItem('cafe_menu') || '[]'); },
  getChefs()        { return JSON.parse(localStorage.getItem('cafe_chefs') || '[]'); },
  getReservations() { return JSON.parse(localStorage.getItem('cafe_reservations') || '[]'); },
  saveReservations(r) { localStorage.setItem('cafe_reservations', JSON.stringify(r)); },
  saveMenu(m)       { localStorage.setItem('cafe_menu', JSON.stringify(m)); },
  nextId() {
    const id = parseInt(localStorage.getItem('cafe_next_id') || '4');
    localStorage.setItem('cafe_next_id', String(id + 1));
    return id;
  }
};

DB.init();
