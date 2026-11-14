import { catchError, filter, map, of, takeUntil, tap } from 'rxjs';

const ageKirill = of(30);

interface INewAge {
  namePerson: string;
  newAge: number;
}

const someComponetC = ageKirill
  .pipe(
    filter((newAge) => {
      return newAge > 21;
    }),
    map((newAge): INewAge => {
      return {
        namePerson: 'Kirill',
        newAge,
      };
    }),
  )
  .subscribe(() => {
    // что-то делается
  });
