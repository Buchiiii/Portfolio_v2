import { Component, signal } from '@angular/core';
import { NavLink, NavService } from '../../core/services/NavService/nav.service';




@Component({
    selector: 'app-header',
    templateUrl: './header.html',
    styleUrls: ['./header.css']
})
export class HeaderComponent {

protected navLinks: Array<NavLink> = [];

    constructor(protected navService: NavService) {
        this.navLinks = this.navService.getNavLinks();

    }






}