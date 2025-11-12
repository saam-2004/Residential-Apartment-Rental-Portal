import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DashboardService } from "../../services/dashboard.service";

@Component({
  selector: "app-amenities",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Amenities Management</h1>
        <button class="btn-primary">Add New Amenity</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let amenity of amenities" class="card p-6">
          <div class="flex items-center mb-4">
            <div
              class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4"
            >
              <span class="material-icons text-primary-600">{{
                amenity.icon
              }}</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900">{{ amenity.name }}</h3>
          </div>
          <p class="text-gray-600 mb-4">{{ amenity.description }}</p>
          <p class="text-sm">
            <span class="font-semibold">Capacity:</span> {{ amenity.capacity }}
          </p>
          <p class="text-sm mt-2">
            <span
              class="badge"
              [ngClass]="amenity.available ? 'badge-success' : 'badge-danger'"
            >
              {{ amenity.available ? "Available" : "Unavailable" }}
            </span>
          </p>
        </div>
      </div>
    </div>
  `,
})
export class AmenitiesComponent implements OnInit {
  amenities: any[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getAmenities().subscribe({
      next: (amenities) => (this.amenities = amenities),
      error: (error) => console.error("Error:", error),
    });
  }
}
