export class InvestmentYelds {
  constructor(
    initialCapital,
    additionalCapital,
    timeLapse,
    yelds,
    totalYelds,
    taxes,
  ) {
    this.initialCapital = initialCapital;
    this.additionalCapital = additionalCapital;
    this.timeLapse = timeLapse;
    this.yelds = yelds;
    this.totalYelds = totalYelds;
    this.taxes = taxes;
    this.finalCapital =
      Number(initialCapital) + Number(yelds) + Number(additionalCapital);
  }
}
