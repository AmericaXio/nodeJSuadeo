import { Router } from "express";
const routes = Router();

const productos = [
    { id: 1, nombre: "Laptop Lenovo", categoria: "Computadoras", precio: 12500, existencia: 10 },
    { id: 2, nombre: "Mouse Logitech", categoria: "Accesorios", precio: 350, existencia: 25 },
    { id: 3, nombre: "Teclado Gamer", categoria: "Accesorios", precio: 850, existencia: 15 },
    { id: 4, nombre: "Monitor Samsung 24", categoria: "Monitores", precio: 3200, existencia: 8 },
    { id: 5, nombre: "Disco SSD 1TB", categoria: "Almacenamiento", precio: 1450, existencia: 12 }
];

// realizar peticiones GET
routes.get('/', (req, res) => {
    res.render('index');
});

routes.get('/productos', (req, res) => {
    res.json(productos);
});

routes.get('/lista', (req, res) => {
    res.render('productos', { titulo: "Catálogo de productos", productos: productos });
});

export default routes;