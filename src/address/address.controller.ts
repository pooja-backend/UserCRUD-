import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { FindAllInputAddress } from './dto/find-all-address.dto';

@Controller('address')
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Post()
  create(@Body() createAddressDto: CreateAddressDto) {
    return this.addressService.createAddress(createAddressDto);
  }

  @Get()
  findAll(@Query() findAllAddress:FindAllInputAddress) {
    return this.addressService.findAll(findAllAddress);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.addressService.findOne(+id);
  }

  @Patch()
  update(@Body() updateAddressDto: UpdateAddressDto) {
    return this.addressService.updateAdd(updateAddressDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.addressService.deleteAdd(+id);
  }
}
