import { Component } from "@angular/core";

@Component({
    selector: "app-projects",
    templateUrl: "./project.html",
    styleUrls: ["./project.css"]
})

export class Projects {
    projects = [
        {
            id: 1,
            name: "Cyber_Vault OS",
            description: "High-performance encrypted storage kernel with sub-millisecond latency distributed architecture.",
            technologies: ["RUST", "WEBSOCKETS"]
        }
    ];


    techColors = [
        { text: 'rgba(0, 245, 255, 1)', border: 'rgba(0, 245, 255, 0.3)', bg: 'rgba(0, 245, 255, 0.1)' },
        { text: 'rgba(208, 91, 255, 1)', border: 'rgba(208, 91, 255, 0.3)', bg: 'rgba(208, 91, 255, 0.1)' },
    ]
}