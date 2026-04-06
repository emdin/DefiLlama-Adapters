const { sumTokensExport } = require('../helper/unwrapLPs');

const ATTESTATION_DIAMOND = '0xc24Df70E408739aeF6bF594fd41db4632dF49188';
const IGRA_TOKEN = '0x093d77d397F8acCbaee0820345E9E700B1233cD1';

module.exports = {
  methodology: 'Staking TVL is IGRA tokens locked in the Attestation Diamond contract. Users register as attesters by staking IGRA, with a 6-month global lockup period.',
  igra: {
    tvl: () => ({}),
    staking: sumTokensExport({
      owners: [ATTESTATION_DIAMOND],
      tokens: [IGRA_TOKEN],
    }),
  },
};
