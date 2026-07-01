import { Component } from "@angular/core";
import { NavService } from "../../core/services/NavService/nav.service";

@Component({
    selector: 'app-hero',
    templateUrl: './hero.html',
    styleUrls: ['./hero.css']

})

export class Hero {
    constructor(protected navService: NavService) { }
}