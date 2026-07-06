import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { JamendoService } from '../../services/jamendo.service';

@Component({
  selector: 'app-search',
  imports: [FormsModule, CommonModule],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {
  private jamendo = inject(JamendoService);
  private cdr = inject(ChangeDetectorRef);

  query = '';
  tracks: any[] = [];
  loading = false;
  currentTrack: any = null;

  search(){
    if(!this.query.trim()) return;
    this.loading = true;
    this.jamendo.searchTracks(this.query).subscribe({
      next: (res) => {
        this.tracks = res.results;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    })
  }

  play(track: any){
    this.currentTrack = track;
  }
}
