/**
 * Purpose: Reusable HTML5 video player with mobile-friendly buffering spinner, autoplay fallback, retry state, and clean decoder teardown on modal close.
 * Impact if changed: Updates video playback behavior and buffering UI in HomeComponent and ServiceDetailComponent modals.
 */
import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  effect,
  input,
  signal
} from '@angular/core';

@Component({
  selector: 'app-video-player',
  standalone: true,
  templateUrl: './video-player.component.html',
  styleUrl: './video-player.component.scss'
})
export class VideoPlayerComponent implements OnDestroy {
  src = input.required<string>();
  poster = input<string>('');
  aspectRatio = input<'9:16' | '16:9'>('16:9');
  title = input<string>('Video preview');

  @ViewChild('shellEl') private shellRef?: ElementRef<HTMLElement>;
  @ViewChild('videoEl') private videoRef?: ElementRef<HTMLVideoElement>;

  isBuffering = signal<boolean>(true);
  needsTapToPlay = signal<boolean>(false);
  hasError = signal<boolean>(false);
  isExpanded = signal<boolean>(false);

  constructor() {
    // Reset loading states whenever a new video source is bound.
    effect(() => {
      const currentSrc = this.src();
      this.hasError.set(false);
      this.needsTapToPlay.set(false);
      this.isBuffering.set(Boolean(currentSrc));
      if (currentSrc) {
        queueMicrotask(() => this.tryPlay());
      }
    });
  }

  onLoadStart(): void {
    this.hasError.set(false);
    this.isBuffering.set(true);
  }

  onWaiting(): void {
    this.isBuffering.set(true);
  }

  onCanPlay(): void {
    this.isBuffering.set(false);
  }

  onPlaying(): void {
    this.isBuffering.set(false);
    this.needsTapToPlay.set(false);
    this.hasError.set(false);
  }

  onPausedOrEnded(): void {
    this.isBuffering.set(false);
  }

  onError(): void {
    this.isBuffering.set(false);
    this.needsTapToPlay.set(false);
    this.hasError.set(true);
  }

  async manualPlay(): Promise<void> {
    const video = this.videoRef?.nativeElement;
    if (!video) return;
    this.needsTapToPlay.set(false);
    this.hasError.set(false);
    try {
      await video.play();
    } catch {
      this.needsTapToPlay.set(true);
    }
  }

  retryLoad(): void {
    const video = this.videoRef?.nativeElement;
    if (!video) return;
    this.hasError.set(false);
    this.isBuffering.set(true);
    video.load();
    void this.tryPlay();
  }

  @HostListener('document:fullscreenchange')
  onFullscreenChange(): void {
    if (!document.fullscreenElement) {
      this.isExpanded.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isExpanded()) {
      void this.exitExpanded();
    }
  }

  /** Expands video to full viewport immediately and requests native fullscreen when supported. */
  async toggleFullscreen(): Promise<void> {
    if (this.isExpanded() || document.fullscreenElement) {
      await this.exitExpanded();
      return;
    }

    this.isExpanded.set(true);

    const shell = this.shellRef?.nativeElement as (HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    }) | undefined;
    const video = this.videoRef?.nativeElement as (HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    }) | undefined;

    try {
      if (shell?.requestFullscreen) {
        await shell.requestFullscreen();
      } else if (shell?.webkitRequestFullscreen) {
        await shell.webkitRequestFullscreen();
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch {
      // Full-viewport CSS expansion (.is-expanded) stays active even when native fullscreen is blocked
    }
  }

  private async exitExpanded(): Promise<void> {
    this.isExpanded.set(false);
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore if browser already exited fullscreen
      }
    }
  }

  private async tryPlay(): Promise<void> {
    const video = this.videoRef?.nativeElement;
    if (!video) return;
    try {
      await video.play();
    } catch (err) {
      // Mobile browsers often block unmuted autoplay; let the user start playback cleanly.
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError') {
        this.isBuffering.set(false);
        this.needsTapToPlay.set(true);
      }
    }
  }

  ngOnDestroy(): void {
    // Abort active network buffering and release the mobile hardware decoder immediately.
    const video = this.videoRef?.nativeElement;
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  }
}
