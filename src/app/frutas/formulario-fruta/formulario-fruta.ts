import { Component, OnInit, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
export class FormularioFruta implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private frutasService = inject(FrutasService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private snackBar = inject(MatSnackBar);

  // Se existir um id na rota, o formulário está em modo de edição.
  editando = false;
  private idFruta: number | null = null;
  salvando = false;

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.editando = true;
      this.idFruta = Number(id);

      // Busca a fruta no servidor e preenche os campos do formulário.
      this.frutasService.getOne(this.idFruta).subscribe({
        next: (fruta) => this.form.patchValue(fruta),
        error: () => this.mostrar('Não foi possível carregar a fruta.'),
      });
    }
  }

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.salvando = true;
    const valores = this.form.getRawValue();

    // Edição usa PUT /frutas/:id. Criação usa POST /frutas.
    const requisicao =
      this.editando && this.idFruta !== null
        ? this.frutasService.update(this.idFruta, { id: this.idFruta, ...valores })
        : this.frutasService.create(valores);

    requisicao.subscribe({
      next: () => {
        this.mostrar(this.editando ? 'Fruta atualizada!' : 'Fruta cadastrada!');
        this.router.navigate(['/']);
      },
      error: () => {
        this.salvando = false;
        this.mostrar('Não foi possível salvar a fruta.');
      },
    });
  }

  private mostrar(mensagem: string) {
    this.snackBar.open(mensagem, 'Fechar', { duration: 3000 });
  }
}