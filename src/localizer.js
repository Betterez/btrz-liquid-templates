function Localizer(engine) {
  this.registerTag("t", {
    parse: function(tagToken, remainTokens) {
      const args = tagToken.args.split("|");
      this.str = (args[0] || "").trim();
      if (args.length > 1) {
        this.tags = args.slice(1);
      }
    },
    render: async function(ctx) {
      let str = await this.liquid.evalValue(this.str, ctx);
      if (str === undefined || str === null) {
        str = "";
      }
      if (ctx && ctx.environments && ctx.environments.localizer && ctx.environments.localizer.get && str !== "") {
        str = ctx.environments.localizer.get(str);
      }
      if (str === undefined || str === null) {
        str = "";
      }
      str = String(str);
      if (this.tags) {
        return await this.liquid.evalValue(`"${str.replace(/"/g, '``')}"|${this.tags}`, ctx);
      }
      return str.replace(/[\"]/g, '``');
    }
});
}

module.exports = {
  Localizer
};
