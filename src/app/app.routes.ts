import { Routes } from '@angular/router';
import { EstudianteCrear } from './componentes/estudiante-crear/estudiante-crear';
import { EstudiantesListar } from './componentes/estudiantes-listar/estudiantes-listar';
import { BuscarPorRut } from './componentes/buscar-por-rut/buscar-por-rut';
import { BuscarBicicletasPorRut } from './componentes/buscar-bicicletas-por-rut/buscar-bicicletas-por-rut';
import { Inicio } from './componentes/inicio/inicio';
import { RegistrarBicicleta } from './componentes/registrar-bicicleta/registrar-bicicleta';
import { Component } from '@angular/core';
import { ListarBicicletasComponent } from './componentes/listar-bicicletas/listar-bicicletas';

export const routes: Routes = [
    {
        path: "",
        component: Inicio
    },
    {
        path: "estudiante-crear",
        component: EstudianteCrear
    },
    {
        path: "estudiante-listar",
        component: EstudiantesListar
    },
    {
        path: "buscar-por-rut",
        component: BuscarPorRut
    },
    {
        path: "buscar-bicicleta-por-rut",
        component: BuscarBicicletasPorRut
    },
    {
        path: "registrar-bicicleta",
        component: RegistrarBicicleta
    },
    {
        path: "listar-bicicletas",
        component: ListarBicicletasComponent
    },
];
