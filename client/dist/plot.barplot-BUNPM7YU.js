import {
  axisstyle,
  font,
  newpane,
  to_svg
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  axisTop
} from "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import {
  format,
  linear
} from "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// src/old/plot.barplot.js
function plot_barplot(data, barcolor, label, pos) {
  const pane = newpane({ x: pos.left + 200, y: pos.top });
  pane.body.style("padding", "10px");
  pane.header.html(label);
  data.sort((a, b) => b.size - a.size);
  plot({
    lst: data,
    holder: pane.body,
    barcolor,
    limit: Math.min(data.length, 20)
  });
}
function plot(p) {
  p.holder.selectAll("*").remove();
  const row = p.holder.append("div").style("margin-bottom", "10px");
  row.append("button").text("more").on("click", () => {
    p.limit = Math.min(p.lst.length, p.limit + 10);
    plot(p);
  });
  row.append("button").text("less").on("click", () => {
    p.limit = Math.max(1, p.limit - 10);
    plot(p);
  });
  row.append("button").text("screenshot").on("click", () => to_svg(svg.node(), "barplot"));
  let barheight = 20, barwidth = 300, space = 5, axisheight = barheight + 5, barspace = barheight / 8, maxlabelwidth = 0, maxvalue = 0;
  const svg = p.holder.append("svg");
  const axisg = svg.append("g");
  for (let i = 0; i < p.limit; i++) {
    let j = p.lst[i];
    maxvalue = Math.max(maxvalue, j.size);
    svg.append("text").text(j.name).attr("font-size", barheight - 2).attr("font-family", font).each(function() {
      maxlabelwidth = Math.max(maxlabelwidth, this.getBBox().width);
    }).remove();
  }
  svg.attr("width", maxlabelwidth + space + barwidth + space).attr("height", axisheight + space + p.limit * (barheight + barspace));
  axisg.attr("transform", "translate(" + (maxlabelwidth + space) + "," + axisheight + ")").call(
    axisTop().scale(
      linear().domain([0, maxvalue]).range([0, barwidth])
    ).tickFormat(format("d"))
  );
  axisstyle({
    axis: axisg,
    showline: true,
    fontsize: barheight * 0.8,
    color: "black"
  });
  let y = axisheight + space;
  const sf = barwidth / maxvalue;
  for (let i = 0; i < p.limit; i++) {
    const j = p.lst[i];
    svg.append("text").text(j.name).attr("x", maxlabelwidth).attr("y", y + barheight / 2).attr("text-anchor", "end").attr("font-size", barheight - 2).attr("font-family", font).attr("dominant-baseline", "central");
    svg.append("rect").attr("x", maxlabelwidth + space).attr("y", y).attr("width", sf * j.size).attr("height", barheight - 1).attr("fill", p.barcolor);
    y += barheight + barspace;
  }
}
export {
  plot_barplot as default
};
//# sourceMappingURL=plot.barplot-BUNPM7YU.js.map
