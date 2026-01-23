import { FakeFavoriteRepository } from './fake-favorite.repository';
import { FavoriteService } from '../src/application/favorite/favorite.service';

async function run() {
  const repo = new FakeFavoriteRepository();
  const service = new FavoriteService(repo);

  console.log('--- ADD FIRST TIME ---');
  console.log(await service.add('user1', 'property1'));
  // expected: { success: true }

  console.log('--- ADD DUPLICATE ---');
  console.log(await service.add('user1', 'property1'));
  // expected: { success: false }

  console.log('--- LIST ---');
  console.log(await service.list('user1'));
  // expected: 1 item

  console.log('--- REMOVE ---');
  console.log(await service.remove('user1', 'property1'));
  // expected: { success: true }

  console.log('--- REMOVE AGAIN ---');
  console.log(await service.remove('user1', 'property1'));
  // expected: { success: false }

  console.log('--- LIST AFTER REMOVE ---');
  console.log(await service.list('user1'));
  // expected: empty array
}

run();
