import { Component, OnDestroy, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnDestroy {
  /** Fecha correcta (04-07-2026) en formato ISO que devuelve <input type="date"> */
  private readonly secretDate = '2026-07-04';

  /** Mientras sea false, NO se renderiza nada de la escena */
  readonly unlocked = signal(false);
  readonly selectedDate = signal('');
  readonly gateError = signal('');

  /** Número de velas */
  readonly total = 34;
  private readonly moveEveryMs = 1500;

  readonly candleRows: number[][] = [
    Array.from({ length: 12 }, (_, i) => i),
    Array.from({ length: 11 }, (_, i) => i + 12),
    Array.from({ length: 11 }, (_, i) => i + 23),
  ];

  readonly litCount = signal(30);
  readonly done = computed(() => this.litCount() >= this.total);

  readonly wandX = signal(50);
  readonly wandY = signal(65);
  readonly wandAngle = signal(-35);
  readonly spell = signal('');

  private moveTimer?: ReturnType<typeof setInterval>;
  private spellTimer?: ReturnType<typeof setTimeout>;
  //private readonly spells = ['¡Incendio!', '¡Lumos!', '¡Accio fuego!', '¡Lumos Maxima!'];
  private readonly spells = [
    '!Stupefy!',
    '!Protego!',
    '!Petrificus Totalus!',
    '!Rictusempra!',
    '!Expecto Patronum!',
    '!Lumos!',
    '!Alohomora!',
    '!Wingardium Leviosa!',
    '!Reparo!',
    '!Accio!',
    '!Aguamenti!',
    '!Incendio!',
    '!Finite Incantatem!',
    '!Riddikulus!',
    '!Obliviate!',
    '!Tarantallegra!',
    '!Sonorus!'
  ];

  ngOnDestroy(): void {
    this.stopMoving();
    clearTimeout(this.spellTimer);
  }

  /** Guarda la fecha elegida en el calendario */
  onDateChange(event: Event): void {
    this.selectedDate.set((event.target as HTMLInputElement).value);
    this.gateError.set('');
  }

  /** Valida la fecha y, si es correcta, muestra la escena */
  validate(): void {
    if (!this.selectedDate()) {
      this.gateError.set('Primero elige una fecha en el calendario 📅');
      return;
    }

    if (this.selectedDate() === this.secretDate) {
      this.unlocked.set(true);
      this.startMoving(); // la varita solo empieza a moverse al desbloquear
    } else {
      this.gateError.set('Esa no es la fecha… intenta de nuevo 💭');
    }
  }

  light(): void {
    if (this.done()) return;

    this.litCount.update((n) => n + 1);
    this.showSpell();

    if (this.done()) {
      this.stopMoving();
    } else {
      this.moveWand();
    }
  }

  reset(): void {
    this.litCount.set(30);
    this.spell.set('');
    this.startMoving();
  }

  private startMoving(): void {
    this.stopMoving();
    this.moveTimer = setInterval(() => this.moveWand(), this.moveEveryMs);
  }

  private stopMoving(): void {
    if (this.moveTimer) {
      clearInterval(this.moveTimer);
      this.moveTimer = undefined;
    }
  }

  private moveWand(): void {
    this.wandX.set(this.random(8, 78));
    this.wandY.set(this.random(12, 78));
    this.wandAngle.set(this.random(-65, -10));
  }

  private showSpell(): void {
    this.spell.set(this.spells[Math.floor(Math.random() * this.spells.length)]);
    clearTimeout(this.spellTimer);
    this.spellTimer = setTimeout(() => this.spell.set(''), 900);
  }

  private random(min: number, max: number): number {
    return Math.round(min + Math.random() * (max - min));
  }
}