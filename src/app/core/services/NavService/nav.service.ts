import { Injectable, signal } from "@angular/core";

export interface NavLink {
    name: string,
    link: string,
}

@Injectable({
    providedIn: 'root'
})
export class NavService {
    private readonly activeIndex = signal<number>(0);
    navLinks: Array<NavLink> = [{ name: "HOME", link: "#home" }, { name: "PROJECTS", link: "#projects" }, { name: "STACK", link: "#stack" }, { name: "CONTACT", link: "#contact" }];


    setActiveIndex(i: number): void {
        this.activeIndex.set(i)
    }

    getActiveIndex(): number {
        return this.activeIndex();
    }

    getNavLinks(): Array<NavLink> {
        return this.navLinks;
    }

}