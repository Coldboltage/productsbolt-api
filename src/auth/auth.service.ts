import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { JwtService } from '@nestjs/jwt';
import { SignJwtDto } from './dto/sign-jwt.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}
  create(createAuthDto: CreateAuthDto) {
    return 'This action adds a new auth';
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }

  test(signJwtDto: SignJwtDto) {
    return {
      access_token: this.jwtService.sign({
        userId: '',
        username: signJwtDto.username,
      }),
    };
  }
}
