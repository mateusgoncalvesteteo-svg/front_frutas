import { Component, OnInit, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FrutasService } from '../../services/frutas.service';
import { Fruta } from '../../models/fruta';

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
export class FormularioFruta implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private frutasService = inject(FrutasService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private snackBar = inject(MatSnackBar);

  salvando = false;
  carregandoEdicao = false;
  frutaId: number | null = null;

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required],
  });

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      if (!Number.isNaN(id)) {
        this.frutaId = id;
        this.carregarFruta(id);
      }
    }
  }

  private carregarFruta(id: number) {
    this.carregandoEdicao = true;
    this.form.disable();

    this.frutasService.getOne(id).subscribe({
      next: (fruta) => {
        this.form.patchValue({
          name: fruta.name,
          description: fruta.description,
          price: fruta.price,
          category: fruta.category,
        });
        this.form.enable();
        this.carregandoEdicao = false;
      },
      error: () => {
        this.form.enable();
        this.carregandoEdicao = false;
        this.snackBar.open('Não foi possível carregar a fruta para edição.', 'Fechar', {
          duration: 3000,
        });
        this.router.navigate(['/']);
      },
    });
  }

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.salvando = true;
    const dadosForm = this.form.getRawValue();

    if (this.frutaId !== null) {
      const frutaAtualizada: Fruta = {
        id: this.frutaId,
        ...dadosForm,
      };

      this.frutasService.update(this.frutaId, frutaAtualizada).subscribe({
        next: () => {
          this.snackBar.open('Fruta atualizada!', 'Fechar', { duration: 3000 });
          this.router.navigate(['/']);
        },
        error: () => {
          this.salvando = false;
          this.snackBar.open('Não foi possível atualizar a fruta.', 'Fechar', { duration: 3000 });
        },
      });
      return;
    }

    this.frutasService.create(dadosForm as Fruta).subscribe({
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