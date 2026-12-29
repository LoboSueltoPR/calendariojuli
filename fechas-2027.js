/* Fechas del Calendario Académico 2027. Es el único lugar donde se cargan.
   Después de cambiar algo, correr:  node generar-ics.mjs

   id      no se cambia nunca: con eso el teléfono sabe que es la misma fecha aunque se mueva
   t       texto que se ve
   c       tipo: ac = académico, fe = feriado, ev = evento
   a, b    primer y último día (sin b, es un solo día)
   modo    'desde' / 'hasta' (usan a), o 'definir' (usa mes, y muestra el texto de cuando)
   hl      fila destacada (inicio y fin de cuatrimestre)
   y       1 = "Martes 30 y miércoles 31", los dos días en la columna del día
   fin     cómo se lee el último día al lado del texto. Sin fin: "(hasta el viernes 5 de marzo)"
           'entre' = "(entre el 1 y 5 de marzo)", 'al' = "(al viernes 22 de octubre)", 'no' = no se escribe
   oculto  1 = queda guardada acá pero no se ve en la página ni en el .ics
   antes   si la fecha se movió, la anterior: antes:{a:'2027-03-05'} o antes:{a:'...',b:'...'}.
           La página la muestra tachada con la marca "Cambió" y la cuenta debajo del título. */
var CALENDARIOS = typeof CALENDARIOS === 'undefined' ? {} : CALENDARIOS;
CALENDARIOS[2027] = {
  anio: 2027,
  actualizado: '2026-12-29',
  estado: 'borrador', /* dejar en '' cuando la universidad lo apruebe */
  fechas: [
    /* ENERO */
    {id:'ano-nuevo', t:'Año Nuevo', c:'fe', a:'2027-01-01'},

    /* FEBRERO */
    {id:'insc-finales-feb', t:'Inscripción a exámenes finales - 1º llamado', c:'ac', modo:'desde', a:'2027-02-01'},
    {id:'equivalencias-1c', t:'Pedido de Equivalencias 1º Cuatrimestre', c:'ac', a:'2027-02-01', b:'2027-03-05'},
    {id:'convocatoria-proyectos', t:'Convocatoria abierta para la presentación de proyectos integrados de Extensión e Investigación', c:'ac', a:'2027-02-01', b:'2027-02-28'},
    {id:'carnaval-1', t:'Carnaval', c:'fe', a:'2027-02-08'},
    {id:'carnaval-2', t:'Carnaval', c:'fe', a:'2027-02-09'},
    {id:'finales-feb-1', t:'Feb-Mzo 1º llamado - Exámenes finales', c:'ac', a:'2027-02-10', b:'2027-02-19'},
    {id:'ca-psico-02', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-02-10'},
    {id:'becas-1', t:'Primer llamado a solicitud de becas', c:'ac', a:'2027-02-15', b:'2027-02-28'},
    {id:'ca-sociales-02', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-02-15'},
    {id:'insc-finales-feb-2', t:'Inscripción a exámenes finales - 2º llamado', c:'ac', modo:'desde', a:'2027-02-17'},
    {id:'ca-derecho-02', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-02-18'},
    {id:'cs-02', t:'Reunión Consejo Superior', c:'ac', a:'2027-02-19'},
    {id:'finales-feb-2', t:'Feb-Mzo 2º llamado - Exámenes finales', c:'ac', a:'2027-02-22', b:'2027-03-05'},

    /* MARZO */
    {id:'docentes-1c', t:'Semana de reuniones con personal docente por facultades', c:'ac', fin:'entre', a:'2027-03-01', b:'2027-03-05'},
    {id:'insc-materias-1c', t:'Inscripción a Materias 1º Cuatrimestre', c:'ac', a:'2027-03-01', b:'2027-03-12'},
    {id:'ingresante-1c', t:'Semana del Ingresante', c:'ac', fin:'entre', a:'2027-03-01', b:'2027-03-05'},
    {id:'inicio-1c', t:'Inicio 1º Cuatrimestre', c:'ac', hl:1, a:'2027-03-08'},
    {id:'ca-psico-03', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-03-09'},
    {id:'cierre-insc', t:'Cierre de inscripciones 2027 (sujeto a cupo)', c:'ac', a:'2027-03-12'},
    {id:'ca-sociales-03', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-03-15'},
    {id:'ca-derecho-03', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-03-18'},
    {id:'colacion-1', t:'Colación de Grado', c:'ac', a:'2027-03-18'},
    {id:'cs-03', t:'Reunión Consejo Superior', c:'ac', a:'2027-03-19'},
    {id:'memoria', t:'Día Nacional de la Memoria por la Verdad y la Justicia', c:'fe', a:'2027-03-24'},
    {id:'jueves-santo', t:'Jueves Santo', c:'fe', a:'2027-03-25'},
    {id:'viernes-santo', t:'Viernes Santo', c:'fe', a:'2027-03-26'},
    {id:'mes-memoria', t:'Actividades por el mes de la Memoria por la Verdad y la Justicia', c:'ac', y:1, a:'2027-03-30', b:'2027-03-31'},

    /* ABRIL */
    {id:'llamado-fac-abr', t:'Llamado a exámenes sujeto al pedido de las Facultades', c:'ac', a:'2027-04-01', b:'2027-04-30'},
    {id:'malvinas', t:'Día del Veterano y de los Caídos en la Guerra de Malvinas', c:'fe', a:'2027-04-02'},
    {id:'bahia-blanca', t:'Conmemoración de la fundación de la ciudad de Bahía Blanca', c:'fe', a:'2027-04-11'},
    {id:'ca-sociales-04', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-04-12'},
    {id:'ca-psico-04', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-04-13'},
    {id:'ca-derecho-04', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-04-15'},
    {id:'cs-04', t:'Reunión Consejo Superior', c:'ac', a:'2027-04-16'},

    /* MAYO */
    {id:'trabajador', t:'Día del Trabajador', c:'fe', a:'2027-05-01'},
    {id:'ca-sociales-05', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-05-10'},
    {id:'ca-psico-05', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-05-11'},
    {id:'docente-univ', t:'Día del Docente Universitario', c:'ev', a:'2027-05-15'},
    {id:'elecciones', t:'Elecciones UNISAL 2027', c:'ac', a:'2027-05-19'},
    {id:'ca-derecho-05', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-05-20'},
    {id:'cs-05', t:'Reunión Consejo Superior', c:'ac', a:'2027-05-21'},
    {id:'maria-auxiliadora', t:'Día de María Auxiliadora', c:'fe', a:'2027-05-24'},
    {id:'revolucion-mayo', t:'Día de la Revolución de Mayo', c:'fe', a:'2027-05-25'},

    /* JUNIO */
    {id:'cert-secundario', t:'Límite entrega certificado de secundario concluido', c:'ac', a:'2027-06-07'},
    {id:'ca-psico-06', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-06-08'},
    {id:'ca-sociales-06', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-06-14'},
    {id:'ca-derecho-06', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-06-17'},
    {id:'cs-06', t:'Reunión Consejo Superior', c:'ac', a:'2027-06-18'},
    {id:'regularidad-1c', t:'Cierre carga de regularidad 1º Cuatrimestre', c:'ac', a:'2027-06-19'},
    {id:'belgrano', t:'Paso a la Inmortalidad del General Manuel Belgrano', c:'fe', a:'2027-06-20'},
    {id:'guemes', t:'Paso a la Inmortalidad del General Martín Miguel de Güemes (17 de junio)', c:'fe', a:'2027-06-21'},
    {id:'fin-1c', t:'Finalización 1º Cuatrimestre', c:'ac', hl:1, a:'2027-06-25'},
    {id:'colacion-2', t:'Colación de Grado', c:'ac', a:'2027-06-25'},
    {id:'insc-finales-jul-1', t:'Inscripción a exámenes finales - 1º llamado', c:'ac', modo:'desde', a:'2027-06-30'},

    /* JULIO */
    {id:'apertura-2c', t:'Apertura inscripciones 2º cuatrimestre (sujeto a cupo)', c:'ac', a:'2027-07-01'},
    {id:'equivalencias-2c', t:'Pedido de Equivalencias 2º Cuatrimestre', c:'ac', a:'2027-07-01', b:'2027-08-06'},
    {id:'finales-jul-1', t:'Jul-Ago 1º llamado - Exámenes finales', c:'ac', a:'2027-07-05', b:'2027-07-16'},
    {id:'independencia', t:'Día de la Independencia', c:'fe', a:'2027-07-09'},
    {id:'ca-sociales-07', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-07-12'},
    {id:'ca-psico-07', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-07-13'},
    {id:'ca-derecho-07', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-07-15'},
    {id:'cs-07', t:'Reunión Consejo Superior', c:'ac', a:'2027-07-16'},
    {id:'receso-invernal', t:'Receso invernal', c:'ac', a:'2027-07-19', b:'2027-07-30'},
    {id:'insc-finales-jul-2', t:'Inscripción a exámenes finales - 2º llamado', c:'ac', modo:'desde', a:'2027-07-27'},

    /* AGOSTO */
    {id:'finales-jul-2', t:'Jul-Ago 2º llamado - Exámenes finales', c:'ac', a:'2027-08-02', b:'2027-08-13'},
    {id:'becas-2', t:'Segundo llamado a solicitud de becas', c:'ac', a:'2027-08-02', b:'2027-08-15'},
    {id:'insc-materias-2c', t:'Inscripción a Materias 2º Cuatrimestre', c:'ac', a:'2027-08-09', b:'2027-08-20'},
    {id:'docentes-2c', t:'Semana de reuniones con personal docente por facultades', c:'ac', fin:'entre', a:'2027-08-09', b:'2027-08-13'},
    {id:'ingresante-2c', t:'Semana del Ingresante (2do cuatrimestre)', c:'ac', fin:'no', a:'2027-08-09', b:'2027-08-13'},
    {id:'ca-sociales-08', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-08-09'},
    {id:'ca-psico-08', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-08-10'},
    {id:'don-bosco', t:'Nacimiento de San Juan Bosco', c:'fe', a:'2027-08-16'},
    {id:'san-martin', t:'Paso a la Inmortalidad del General José de San Martín', c:'fe', a:'2027-08-16'},
    {id:'inicio-2c', t:'Inicio 2º Cuatrimestre', c:'ac', hl:1, a:'2027-08-17'},
    {id:'ca-derecho-08', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-08-19'},
    {id:'cs-08', t:'Reunión Consejo Superior', c:'ac', a:'2027-08-20'},
    {id:'semana-abogacia', t:'Semana de la Abogacía UNISAL: Derecho que transforma', c:'ev', fin:'no', a:'2027-08-23', b:'2027-08-27'},
    {id:'apertura-2028', t:'Apertura inscripciones 2028', c:'ac', a:'2027-08-30'},
    {id:'jornadas-gestion', t:'VI Jornadas Nacionales de Gestión Educativa', c:'ev', modo:'definir', mes:'2027-08', cuando:'A definir'},

    /* SEPTIEMBRE */
    {id:'llamado-fac-sep', t:'Llamado a exámenes sujeto al pedido de las Facultades', c:'ac', a:'2027-09-01', b:'2027-09-30'},
    {id:'maestro', t:'Día del Maestro', c:'fe', a:'2027-09-11'},
    {id:'ca-sociales-09', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-09-13'},
    {id:'ca-psico-09', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-09-14'},
    {id:'ca-derecho-09', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-09-16'},
    {id:'cs-09', t:'Reunión Consejo Superior', c:'ac', a:'2027-09-17'},
    {id:'estudiante', t:'Día del Estudiante', c:'fe', a:'2027-09-21'},
    {id:'patrona', t:'Día de la patrona de Bahía Blanca', c:'fe', a:'2027-09-24'},
    {id:'territoriales-psico', t:'Experiencias territoriales para estudiantes de la Lic. en Psicología (optativo)', c:'ev', modo:'definir', mes:'2027-09', cuando:'A definir'},
    {id:'recreativo', t:'Encuentro Recreativo y Deportivo', c:'ev', modo:'definir', mes:'2027-09', cuando:'A definir'},

    /* OCTUBRE */
    {id:'ca-sociales-10', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-10-04'},
    {id:'salud-mental', t:'Semana de la Salud Mental', c:'ev', fin:'no', a:'2027-10-10', b:'2027-10-17'},
    {id:'diversidad', t:'Día del Respeto por la Diversidad Cultural', c:'fe', a:'2027-10-11'},
    {id:'ca-psico-10', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-10-12'},
    {id:'cs-10', t:'Reunión Consejo Superior', c:'ac', a:'2027-10-15'},
    {id:'ca-derecho-10', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-10-21'},
    {id:'puertas-abiertas', t:'Jornada Puertas Abiertas', c:'ac', fin:'al', a:'2027-10-21', b:'2027-10-22'},
    {id:'colacion-3', t:'Colación de Grado', c:'ac', a:'2027-10-29'},

    /* NOVIEMBRE */
    {id:'logoterapia', t:'Encuentro Federal de Logoterapia y perspectivas afines', c:'ev', a:'2027-11-04', b:'2027-11-06'},
    {id:'unicom', t:'UNICOM', c:'ev', a:'2027-11-08'},
    {id:'ca-psico-11', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-11-09'},
    {id:'regularidad-2c', t:'Cierre carga de regularidad 2º Cuatrimestre', c:'ac', a:'2027-11-13'},
    {id:'ca-sociales-11', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-11-15'},
    {id:'ca-derecho-11', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-11-18'},
    {id:'fin-2c', t:'Finalización 2º Cuatrimestre', c:'ac', hl:1, a:'2027-11-19'},
    {id:'cs-11', t:'Reunión Consejo Superior', c:'ac', a:'2027-11-19'},
    {id:'soberania', t:'Día de la Soberanía Nacional', c:'fe', a:'2027-11-20'},
    {id:'insc-finales-nov-1', t:'Inscripción a exámenes finales - 1º llamado', c:'ac', modo:'desde', a:'2027-11-22'},
    {id:'finales-nov-1', t:'Nov-Dic 1º llamado - Exámenes finales', c:'ac', a:'2027-11-25', b:'2027-12-14'},
    {id:'no-docente', t:'Día del No Docente Universitario (día laborable)', c:'ev', a:'2027-11-26'},
    {id:'territoriales-der-soc', t:'Experiencias territoriales para estudiantes de la Facultad de Derecho y Facultad de Ciencias Sociales (optativo)', c:'ev', modo:'definir', mes:'2027-11', cuando:'A definir'},

    /* DICIEMBRE */
    {id:'inmaculada', t:'Inmaculada Concepción de María', c:'fe', a:'2027-12-08'},
    {id:'insc-finales-nov-2', t:'Inscripción a exámenes finales - 2º llamado', c:'ac', modo:'desde', a:'2027-12-10'},
    {id:'ca-sociales-12', t:'Reunión Consejo Académico Facultad de Ciencias Sociales', c:'ac', a:'2027-12-13'},
    {id:'ca-psico-12', t:'Reunión Consejo Académico Facultad de Psicología', c:'ac', a:'2027-12-14'},
    {id:'finales-nov-2', t:'Nov-Dic 2º llamado - Exámenes finales', c:'ac', a:'2027-12-15', b:'2027-12-30'},
    {id:'ca-derecho-12', t:'Reunión Consejo Académico Facultad de Derecho', c:'ac', a:'2027-12-16'},
    {id:'cs-12', t:'Reunión Consejo Superior', c:'ac', a:'2027-12-17'},
    {id:'nochebuena', t:'Nochebuena', c:'fe', a:'2027-12-24'},
    {id:'navidad', t:'Navidad', c:'fe', a:'2027-12-25'},

    /* 2028 */
    {id:'ano-nuevo-2028', t:'Año Nuevo', oculto:1, c:'fe', a:'2028-01-01'},
    {id:'receso-estival', t:'Receso estival', oculto:1, c:'ac', modo:'desde', a:'2028-01-03'},
    {id:'insc-finales-feb-2028', t:'Inscripción a exámenes finales', oculto:1, c:'ac', modo:'desde', a:'2028-02-01'},
    {id:'finales-feb-1-2028', t:'Feb-Mzo 1º llamado - Exámenes finales', oculto:1, c:'ac', a:'2028-02-07', b:'2028-02-18'},
    {id:'finales-feb-2-2028', t:'Feb-Mzo 2º llamado - Exámenes finales', oculto:1, c:'ac', a:'2028-02-21', b:'2028-03-03'},
    {id:'inicio-1c-2028', t:'Inicio 1º Cuatrimestre', oculto:1, c:'ac', hl:1, a:'2028-03-06'},
    {id:'feriados-marzo-2028', t:'Feriados de marzo', oculto:1, c:'fe', modo:'definir', mes:'2028-03', cuando:'A confirmar'}
  ]
};
