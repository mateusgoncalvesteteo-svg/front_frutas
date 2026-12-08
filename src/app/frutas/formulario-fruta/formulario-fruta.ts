import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FrutasService } from '../../services/frutas.service';

@Component({
  selector: 'app-formulario-fruta',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './formulario-fruta.html',
  styleUrl: './formulario-fruta.css',
})
export class FormularioFruta {
  private fb = inject(NonNullableFormBuilder);
  private frutasService = inject(FrutasService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  salvando = false;

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required],
  });

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.salvando = true;

    this.frutasService.create(this.form.getRawValue()).subscribe({
      next: () => {
        this.snackBar.open('Fruta cadastrada!', 'Fechar', { duration: 3000 });
        this.router.navigate(['/']);
      },
      error: () => {
        this.salvando = false;
        this.snackBar.open('Não foi possível cadastrar a fruta.', 'Fechar', { duration: 3000 });
      },
    });
  }
}