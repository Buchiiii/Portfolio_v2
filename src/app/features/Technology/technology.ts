import { Component, signal } from '@angular/core';


@Component({
    selector: 'app-technology',
    templateUrl: './technology.html',
    styleUrls: ['./technology.css']
})
export class Technology {

    stack = [
        { name: 'TYPESCRIPT', icon: 'assets/TS.png' },
        { name: 'ANGULAR', icon: "assets/angular.png" },
        { name: 'NODE JS', icon: "assets/nodejs.png" },
        { name: 'NEST JS', icon: "assets/nestjs.png" },
        { name: 'REACT', icon: "assets/react.jfif" },
        { name: 'JAVASCRIPT', icon: "assets/js.jpg" },
        { name: 'DOCKER', icon: "assets/docker.png" },
        { name: 'POSTGRES', icon: "assets/postgres.png" },     
        { name: 'SQL', icon: "assets/sql.png" },

    ]


    constructor() { }






}