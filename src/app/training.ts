function sum(a: number, b: number): number {
  return a + b;
}

type UploadStatus = 'loading' | 'success' | 'error';
let uploadStatus: UploadStatus = 'loading';

type textFormat = 'uppercase' | 'lowercase' | 'capitalize';
let format: textFormat = 'uppercase';

interface IUser {
  name: string;
  surname: string;
  age: number;
  email?: string;
}

interface Admin extends IUser {
  role: string;
}

const users: IUser[] = [
  { name: 'Aigerim', surname: 'Beisembekova', age: 34, email: 'aigerim@example.com' },
  { name: 'Alpamys', surname: 'Bissengaliyev', age: 31, email: 'alpamys@example.com' },
  { name: 'Mihrimah', surname: 'Murat', age: 5 },
  { name: 'Nairiyat', surname: 'Murat', age: 2 },
];

const adultUsers: IUser[] = users.filter((user) => user.age >= 18);
console.log('Adult Users:', adultUsers);

const admin: Admin = {
  name: 'Aigerim',
  surname: 'Beisembekova',
  age: 34,
  role: 'admin',
};

function formatText(text: string, format: textFormat): string {
  switch (format) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'capitalize':
      return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    default:
      return text;
  }
}

console.log(formatText('hello world', 'uppercase'));
console.log(formatText('AIGERIM', 'lowercase'));
console.log(formatText('lets go', 'capitalize'));

function removeSymbol(text: string, symbolToRemove: string): string {
  const regex = new RegExp(symbolToRemove, 'g');
  return text.replace(regex, '');
}

console.log(removeSymbol('banana', 'a'));
console.log(removeSymbol('Aigerim Beisembekova', 'e'));
