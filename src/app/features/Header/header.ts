import { Component, signal } from '@angular/core';
import { NavService } from '../../core/services/NavService/nav.service';




@Component({
    selector: 'app-header',
    templateUrl: './header.html',
    styleUrls: ['./header.css']
})
export class HeaderComponent {

    constructor(protected navService: NavService) { }





}