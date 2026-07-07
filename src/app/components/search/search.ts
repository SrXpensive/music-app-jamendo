import { Component, inject, ChangeDetectorRef, ViewChild, ElementRef } from '@angular/core';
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

  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  private jamendo = inject(JamendoService);
  private cdr = inject(ChangeDetectorRef);

  query = '';
  tracks: any[] = [];
  loading = false;
  currentTrack: any = null;

  genres = ['rock', 'jazz', 'classical', 'electronic', 'pop', 'hiphop', 'folk', 'metal', 'hardcore', 'uptempo'];
  selectedGenre = '';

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

  loadGenre(genre: string){
    this.selectedGenre = genre;
    this.loading = true;
    this.jamendo.getTracksByGenre(genre).subscribe({
      next: (res) => {
        this.tracks = res.results;
        this.loading = false;
        this.playRandom();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    })
  }

  playRandom(){
    if(this.tracks.length === 0) return;
    const randomIndex = Math.floor(Math.random() * this.tracks.length);
    this.currentTrack = this.tracks[randomIndex];
  }
}
