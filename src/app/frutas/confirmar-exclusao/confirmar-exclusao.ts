import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

export interface DadosConfirmacao {
  nome: string;
}

@Component({
  selector: 'app-confirmar-exclusao',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './confirmar-exclusao.html',
  styleUrl: './confirmar-exclusao.css',
})
export class ConfirmarExclusao {
  readonly dados = inject<DadosConfirmacao>(MAT_DIALOG_DATA);
  readonly dialogRef = inject<MatDialogRef<ConfirmarExclusao, boolean>>(MatDialogRef);
}