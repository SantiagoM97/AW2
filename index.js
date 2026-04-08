import { readFile } from 'fs/promises'

const archivoUsuarios = await readFile('./usuarios.json', 'utf-8')
const usuarios = JSON.parse(archivoUsuarios)

const archivoProductos = await readFile('./productos.json', 'utf-8')
const productos = JSON.parse(archivoProductos)

const archivoVentas = await readFile('./ventas.json', 'utf-8')
const ventas = JSON.parse(archivoVentas)

const get_usuarios = (usuario) =>{
   return usuarios.filter(e=> e.nombre === nombre)
    };

   usuarios.forEach(element => {
    console.log(element.nombre)
});


productos.forEach(element => {
    console.log(element.nombre)
});

ventas.forEach(element => {
    console.log(element.direccion)
});

