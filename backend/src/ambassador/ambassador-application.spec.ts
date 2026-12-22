import {
  type CanActivate,
  type ExecutionContext,
  type INestApplication,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { RolesGuard } from '../auth/guard/roles.guard';
import { PrismaService } from '../prisma/prisma.service';
import {
  AmbassadorApplicationAdminController,
  AmbassadorApplicationController,
  AmbassadorApplicationService,
} from './ambassador-application';

const good = {
  name: ' Lena Ortiz ',
  email: 'Lena@Example.com',
  whatsapp: '+34600111222',
  country: 'ES',
  platform: 'TIKTOK',
  handle: '@lena',
  plan: 'I make short study videos and will show Teyro in them.',
};

describe('ambassador applications', () => {
  let app: INestApplication;
  let role = 'ADMIN';
  const db = {
    findFirst: jest.fn(),
    create: jest.fn(),
    findMany: jest.fn(),
    groupBy: jest.fn(),
    updateMany: jest.fn(),
  };
  const signIn: CanActivate = {
    canActivate: (ctx: ExecutionContext) => {
      ctx.switchToHttp().getRequest<{ user: unknown }>().user = {
        id: 'admin-1',
        role,
      };
      return true;
    },
  };

  beforeAll(async () => {
    const mod = await Test.createTestingModule({
      controllers: [
        AmbassadorApplicationAdminController,
        AmbassadorApplicationController,
      ],
      providers: [
        AmbassadorApplicationService,
        RolesGuard,
        { provide: PrismaService, useValue: { ambassadorApplication: db } },
      ],
    })
      .overrideGuard(AuthGuard('jwt'))
      .useValue(signIn)
      .compile();
    app = mod.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });
  afterAll(() => app.close());
  beforeEach(() => {
    jest.resetAllMocks();
    role = 'ADMIN';
    db.findFirst.mockResolvedValue(null);
    db.groupBy.mockResolvedValue([{ status: 'NEW', _count: { _all: 51 } }]);
    db.findMany.mockResolvedValue([]);
  });

  const send = (body: object) =>
    request(app.getHttpServer()).post('/ambassador/applications').send(body);

  it('saves a good application, tidied up', async () => {
    await send(good).expect(200, { ok: true });
    expect(db.create).toHaveBeenCalledWith({
      data: { ...good, name: 'Lena Ortiz', email: 'lena@example.com' },
    });
  });

  it('needs no handle from someone who is not on social', async () => {
    const { handle: _handle, ...rest } = good;
    await send({ ...rest, platform: 'NONE' }).expect(200);
    expect(db.create.mock.calls[0][0].data.handle).toBeNull();
    await send(rest).expect(400);
  });

  it.each([
    ['email', 'nope'],
    ['whatsapp', '0600111222'],
    ['country', 'Spain'],
    ['platform', 'MYSPACE'],
    ['plan', 'videos'],
    ['status', 'SELECTED'],
  ])('turns away a bad %s', async (field, value) => {
    await send({ ...good, [field]: value }).expect(400);
    expect(db.create).not.toHaveBeenCalled();
  });

  it('says yes to a script or a double tap but keeps nothing', async () => {
    await send({ ...good, website: 'http://spam.example' }).expect(200, {
      ok: true,
    });
    db.findFirst.mockResolvedValue({ id: 'x' });
    await send(good).expect(200, { ok: true });
    expect(db.create).not.toHaveBeenCalled();
  });

  it('lists and reviews for admins only', async () => {
    const id = '7d9c1c0e-52a6-4f0e-8f0a-0f3b6f1f2a11';
    const list = () =>
      request(app.getHttpServer()).get(
        '/ambassador/admin/applications?status=NEW&page=2',
      );
    const res = await list().expect(200);
    expect(res.body).toMatchObject({
      total: 51,
      page: 2,
      pageCount: 2,
      counts: { NEW: 51, SELECTED: 0, DECLINED: 0 },
    });
    expect(db.findMany.mock.calls[0][0]).toMatchObject({
      where: { status: 'NEW' },
      skip: 50,
      take: 50,
    });

    const review = () =>
      request(app.getHttpServer())
        .patch(`/ambassador/admin/applications/${id}`)
        .send({ status: 'SELECTED' });
    db.updateMany
      .mockResolvedValueOnce({ count: 1 })
      .mockResolvedValueOnce({ count: 0 });
    await review().expect(200);
    expect(db.updateMany.mock.calls[0][0].data).toMatchObject({
      status: 'SELECTED',
      reviewedById: 'admin-1',
    });
    await review().expect(404);

    role = 'STUDENT';
    await list().expect(403);
    await review().expect(403);
  });
});
