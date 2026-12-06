import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { FrutasService } from '../../services/frutas.service';
import { Fruta } from '../../models/fruta';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-lista-frutas',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, CurrencyPipe],
  templateUrl: './lista-frutas.html',
  styleUrl: './lista-frutas.css',
})
export class ListaFrutas implements OnInit {
  private frutasService = inject(FrutasService);

  displayedColumns = ['name', 'category', 'price'];
  dataSource = new MatTableDataSource<Fruta>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.frutasService.list().subscribe(frutas => {
      this.dataSource.data = frutas;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }
}