import { AfterViewInit, Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Subject, debounceTime } from 'rxjs';
import { FrutasService } from '../../services/frutas.service';
import { Fruta } from '../../models/fruta';

@Component({
  selector: 'app-lista-frutas',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    RouterLink,
    CurrencyPipe,
    UpperCasePipe,
  ],
  templateUrl: './lista-frutas.html',
  styleUrl: './lista-frutas.css',
})
export class ListaFrutas implements OnInit, AfterViewInit {
  private frutasService = inject(FrutasService);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Avisa que o usuário mexeu em um filtro. O debounce espera a pessoa parar de digitar.
  private busca$ = new Subject<void>();

  displayedColumns = ['name', 'category', 'price', 'acoes'];
  dataSource = new MatTableDataSource<Fruta>([]);
  carregando = signal(true);

  filtroNome = '';
  filtroCategoria = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    // Depois de 300 ms sem digitar, atualiza a URL com os filtros atuais.
    this.busca$.pipe(debounceTime(300)).subscribe(() => {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          name: this.filtroNome || null,
          category: this.filtroCategoria || null,
        },
      });
    });

    // Sempre que a URL muda, busca as frutas no servidor com os filtros da URL.
    this.route.queryParamMap.subscribe((params) => {
      this.filtroNome = params.get('name') ?? '';
      this.filtroCategoria = params.get('category') ?? '';
      this.carregando.set(true);

      this.frutasService
        .list({ name: this.filtroNome, category: this.filtroCategoria })
        .subscribe({
          next: (frutas) => {
            this.dataSource.data = frutas;
            this.paginator?.firstPage();
            this.carregando.set(false);
          },
          error: () => {
            this.carregando.set(false);
            this.mostrar('Erro ao carregar as frutas.');
          },
        });
    });
  }

  ngAfterViewInit() {
    // Liga paginador e ordenação à tabela uma única vez, depois que a view está pronta.
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  onFiltroNomeChange(valor: string) {
    this.filtroNome = valor;
    this.busca$.next();
  }

  onFiltroCategoriaChange(valor: string) {
    this.filtroCategoria = valor;
    this.busca$.next();
  }

  excluir(fruta: Fruta) {
    this.frutasService.delete(fruta.id).subscribe({
      next: () => {
        this.dataSource.data = this.dataSource.data.filter((f) => f.id !== fruta.id);
        this.mostrar(`${fruta.name} removida.`);
      },
      error: () => this.mostrar('Não foi possível remover a fruta.'),
    });
  }

  private mostrar(mensagem: string) {
    this.snackBar.open(mensagem, 'Fechar', { duration: 3000 });
  }
}