import { Routes } from '@angular/router';
import { AutoresComponent } from './components/autores/autores.component';
import { IntroduccionComponent } from './components/introduccion/introduccion.component';
import { ContenidosComponent } from './components/contenidos/contenidos.component';
import { EducacionDesarrolloSociedadComponent } from './components/unidad1/educacion-desarrollo-sociedad/educacion-desarrollo-sociedad.component';
import { SociedadComponent } from './components/unidad1/sociedad/sociedad.component';
import { PapelEducacionComponent } from './components/unidad1/papel-educacion/papel-educacion.component';
import { PoliticasSocialesComponent } from './components/unidad1/politicas-sociales/politicas-sociales.component';
import { PoliticaEducacionalComponent } from './components/unidad1/politica-educacional/politica-educacional.component';
import { SistemaNacionalEducacionComponent } from './components/unidad1/sistema-nacional-educacion/sistema-nacional-educacion.component';
import { ConceptosDesarrolloComponent } from './components/unidad1/conceptos-desarrollo/conceptos-desarrollo.component';
import { Unidad2Component } from './components/unidad2/unidad2.component';
import { Unidad3Component } from './components/unidad3/unidad3.component';
import { Unidad4Component } from './components/unidad4/unidad4.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [

  {path: '', component: HomeComponent},
  {path: 'autores', component: AutoresComponent},
  {path: 'introduccion', component: IntroduccionComponent},
  {path: 'contenidos', component: ContenidosComponent},
  {path: 'unidad1/educacion-desarrollo-sociedad', component: EducacionDesarrolloSociedadComponent},
  {path: 'unidad1/sociedad', component: SociedadComponent},
  {path: 'unidad1/papel-educacion', component: PapelEducacionComponent},
  {path: 'unidad1/conceptos-desarrollo-educacion', component: ConceptosDesarrolloComponent},
  {path: 'unidad1/politicas-sociales', component: PoliticasSocialesComponent},
  {path: 'unidad1/politica-educacional', component: PoliticaEducacionalComponent},
  {path: 'unidad1/sistema-nacional-educacion', component: SistemaNacionalEducacionComponent},
  {path: 'unidadII', component: Unidad2Component},
  {path: 'unidadIII', component: Unidad3Component},
  {path: 'unidadIV', component: Unidad4Component}

];
