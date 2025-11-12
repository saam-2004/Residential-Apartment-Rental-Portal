import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DashboardService } from "../../services/dashboard.service";

@Component({
  selector: "app-units",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Units Management</h1>
        <button class="btn-primary">Add New Unit</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let unit of units" class="card p-6">
          <h3 class="text-xl font-bold text-gray-900 mb-2">
            {{ unit.unit_number }}
          </h3>
          <p class="text-gray-600 mb-4">{{ unit.tower_name }}</p>
          <div class="space-y-2 text-sm">
            <p>
              <span class="font-semibold">Bedrooms:</span> {{ unit.bedrooms }}
            </p>
            <p>
              <span class="font-semibold">Rent:</span> \${{
                unit.rent_amount
              }}/mo
            </p>
            <p>
              <span class="font-semibold">Status:</span>
              <span
                class="badge badge-{{
                  unit.status === 'available' ? 'success' : 'warning'
                }}"
                >{{ unit.status }}</span
              >
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class UnitsComponent implements OnInit {
  units: any[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getUnits().subscribe({
      next: (units) => (this.units = units),
      error: (error) => console.error("Error:", error),
    });
  }
}
