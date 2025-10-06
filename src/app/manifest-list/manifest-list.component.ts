import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

interface Manifest {
  id: string;
  date: Date;
  numberOfItems: number;
}

@Component({
  selector: 'app-manifest-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatCardModule],
  templateUrl: './manifest-list.component.html',
  styleUrls: ['./manifest-list.component.scss']
})
export class ManifestListComponent implements OnInit {
  manifests: Manifest[] = [
    { id: 'M001', date: new Date('2025-06-10'), numberOfItems: 5 },
    { id: 'M002', date: new Date('2025-06-12'), numberOfItems: 8 },
    { id: 'M003', date: new Date('2025-06-15'), numberOfItems: 3 }
  ];

  constructor() { }

  ngOnInit(): void {}

  viewManifest(manifest: Manifest) {
    // TODO: Implement view logic (e.g., navigate to detail page)
    alert(`Viewing manifest ${manifest.id}`);
  }
}
