import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DashboardService } from "../../services/dashboard.service";

@Component({
  selector: "app-towers",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Towers Management</h1>
        <button class="btn-primary">Add New Tower</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div *ngFor="let tower of towers" class="card p-6">
          <h3 class="text-2xl font-bold text-gray-900 mb-2">
            {{ tower.name }}
          </h3>
          <p class="text-gray-600 mb-4">{{ tower.address }}</p>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-600">Total Floors</p>
              <p class="text-2xl font-bold text-primary-600">
                {{ tower.total_floors }}
              </p>
            </div>
            <div>
              <p class="text-sm text-gray-600">Total Units</p>
              <p class="text-2xl font-bold text-primary-600">
                {{ tower.total_units }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class TowersComponent implements OnInit {
  towers: any[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getTowers().subscribe({
      next: (towers) => (this.towers = towers),
      error: (error) => console.error("Error:", error),
    });
  }
}
