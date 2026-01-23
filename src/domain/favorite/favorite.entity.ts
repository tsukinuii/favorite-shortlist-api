export class Favorite {
  constructor(
    public readonly userId: string,
    public readonly propertyId: string,
    public readonly createdAt: Date,
  ) {}
}