/**
 * line3d and spline3d: line series in true 3D space for Highcharts.
 * Proposal prototype. Requires highcharts.js and highcharts-3d.js (tested with 13.0.2 and 13.1.1).
 *
 * Each point is [x, y, z] (or {x, y, z}) like scatter3d, and the series is drawn as a
 * connected line through 3D space, projected with the chart's own 3D camera, so it
 * rotates with the axes, gridlines and frame.
 *
 *   type: 'line3d'    straight segments between points (like `line`)
 *   type: 'spline3d'  a smooth curve through the points (like `spline`), interpolated in
 *                     3D before projection, so the curve stays correct from any viewing angle
 *
 * Extra options (both types):
 *   dropLines:       { enabled, every, color, width, dashStyle }
 *                    vertical lines from points down (or up) to the threshold plane
 *   floorProjection: { enabled, color, width, dashStyle, opacity }
 *                    the line's footprint on the threshold plane (y = threshold, or the
 *                    y axis minimum when threshold is null)
 *   threshold:       the y value of that plane (default null = y axis minimum)
 *   splineResolution: segments drawn between two points of a spline3d (default 16)
 *   monotoneY:       spline3d only: smooth in x and z, but y never overshoots between points
 *   fillColor:       fills closed runs (first point equals last), e.g. map shapes on a plane
 */
(function (H) {
  'use strict';
  if (!H || !H.seriesTypes || !H.seriesTypes.scatter3d) {
    throw new Error('line3d.js needs highcharts-3d.js to be loaded first');
  }
  const { merge, pick, defined } = H;
  const Scatter3D = H.seriesTypes.scatter3d;
  const project3d = H.Series.prototype.translate3dPoints;

  /** Project points given in 3D plot space ({x, y, z} in axis pixels) with the chart camera. */
  function project(series, pts) {
    const fake = {
      options: series.options,
      chart: series.chart,
      index: series.index,
      zAxis: { translate: (v) => v },            // z is already in plot pixels
      points: pts.map((p) => ({ plotX: p.x, plotY: p.y, z: p.z, isInside: true }))
    };
    project3d.call(fake);
    return fake.points;
  }

  /** Split the series points into runs of defined points (nulls break the line, like `line`). */
  function segments(series) {
    const out = [];
    let cur = [];
    series.points.forEach((p) => {
      if (p.isNull || !defined(p.axisXpos) || !defined(p.axisYpos) || !defined(p.axisZpos)) {
        if (cur.length) out.push(cur);
        cur = [];
      } else {
        cur.push({ x: p.axisXpos, y: p.axisYpos, z: p.axisZpos });
      }
    });
    if (cur.length) out.push(cur);
    return out;
  }

  /** Centripetal Catmull-Rom through a run of 3D points (no cusps, no self-loops). */
  function catmullRom(run, steps) {
    if (run.length < 3) return run.slice();
    const dist = (a, b) => Math.pow(
      Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) || 1e-6, 0.5);
    const lerp = (a, b, ta, tb, t) => {
      const w = (tb - ta) || 1e-6, ka = (tb - t) / w, kb = (t - ta) / w;
      return { x: ka * a.x + kb * b.x, y: ka * a.y + kb * b.y, z: ka * a.z + kb * b.z };
    };
    const first = run[0], last = run[run.length - 1];
    const closed = Math.hypot(first.x - last.x, first.y - last.y, first.z - last.z) < 1e-6;
    const P = closed
      ? [run[run.length - 2]].concat(run, [run[1]])
      : [{ x: 2 * first.x - run[1].x, y: 2 * first.y - run[1].y, z: 2 * first.z - run[1].z }]
        .concat(run, [{
          x: 2 * last.x - run[run.length - 2].x,
          y: 2 * last.y - run[run.length - 2].y,
          z: 2 * last.z - run[run.length - 2].z
        }]);
    const out = [run[0]];
    for (let i = 1; i < P.length - 2; i++) {
      const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
      const t0 = 0, t1 = t0 + dist(p0, p1), t2 = t1 + dist(p1, p2), t3 = t2 + dist(p2, p3);
      for (let s = 1; s <= steps; s++) {
        const t = t1 + (t2 - t1) * s / steps;
        const a1 = lerp(p0, p1, t0, t1, t), a2 = lerp(p1, p2, t1, t2, t), a3 = lerp(p2, p3, t2, t3, t);
        const b1 = lerp(a1, a2, t0, t2, t), b2 = lerp(a2, a3, t1, t3, t);
        out.push(lerp(b1, b2, t1, t2, t));
      }
    }
    return out;
  }

  function toPath(pts) {
    return pts.map((p, i) => [i ? 'L' : 'M', p.plotX, p.plotY]);
  }

  class Line3DSeries extends Scatter3D {
    /** The curve in 3D plot space, one array per unbroken run. */
    curve3d() {
      return segments(this);
    }

    floorY() {
      const yAxis = this.yAxis, t = this.options.threshold;
      const v = t === null || !defined(t) ? yAxis.min : Math.min(Math.max(t, yAxis.min), yAxis.max);
      return yAxis.translate(v, 0, 1, 0, 1);
    }

    getGraphPath() {
      if (!this.chart.is3d()) return super.getGraphPath.apply(this, arguments);
      const path = [], fill = this.options.fillColor;
      this.curve3d().forEach((run) => {
        path.push.apply(path, toPath(project(this, run)));
        const a = run[0], b = run[run.length - 1];
        // fillColor: a closed run (first point = last point) is drawn as a filled shape
        if (fill && run.length > 3 && Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 1e-6) path.push(['Z']);
      });
      this.graphPath = path;
      return path;
    }

    drawGraph() {
      super.drawGraph.apply(this, arguments);
      if (this.graph && this.options.fillColor && !this.chart.styledMode) {
        this.graph.attr({ fill: this.options.fillColor });
      }
      if (this.chart.is3d()) this.drawExtras();
    }

    drawExtras() {
      const series = this, o = series.options, chart = series.chart, styled = chart.styledMode;
      const fy = series.floorY();
      const color = series.color;

      // Footprint on the threshold plane
      const fp = o.floorProjection || {};
      if (fp.enabled) {
        const d = [];
        series.curve3d().forEach((run) => {
          d.push.apply(d, toPath(project(series, run.map((p) => ({ x: p.x, y: fy, z: p.z })))));
        });
        if (!series.floorGraph) {
          series.floorGraph = chart.renderer.path().addClass('highcharts-floor-projection')
            .attr({ zIndex: -1 }).add(series.group);
        }
        series.floorGraph.attr({ d: d });
        if (!styled) {
          series.floorGraph.attr({
            stroke: pick(fp.color, color), 'stroke-width': pick(fp.width, 1),
            dashstyle: fp.dashStyle || 'Solid', opacity: pick(fp.opacity, 0.35), fill: 'none'
          });
        }
      } else if (series.floorGraph) {
        series.floorGraph = series.floorGraph.destroy();
      }

      // Drop lines to the threshold plane
      const dl = o.dropLines || {};
      if (dl.enabled) {
        const every = Math.max(1, dl.every || 1), d = [];
        series.points.forEach((p, i) => {
          if (p.isNull || i % every || !defined(p.axisXpos)) return;
          const ends = project(series, [
            { x: p.axisXpos, y: p.axisYpos, z: p.axisZpos },
            { x: p.axisXpos, y: fy, z: p.axisZpos }
          ]);
          d.push(['M', ends[0].plotX, ends[0].plotY], ['L', ends[1].plotX, ends[1].plotY]);
        });
        if (!series.dropGraph) {
          series.dropGraph = chart.renderer.path().addClass('highcharts-drop-lines')
            .attr({ zIndex: -1 }).add(series.group);
        }
        series.dropGraph.attr({ d: d });
        if (!styled) {
          series.dropGraph.attr({
            stroke: pick(dl.color, color), 'stroke-width': pick(dl.width, 1),
            dashstyle: dl.dashStyle || 'Dot', opacity: pick(dl.opacity, 0.5)
          });
        }
      } else if (series.dropGraph) {
        series.dropGraph = series.dropGraph.destroy();
      }
    }

    destroy() {
      ['floorGraph', 'dropGraph'].forEach((k) => { if (this[k]) this[k] = this[k].destroy(); });
      return super.destroy.apply(this, arguments);
    }
  }

  Line3DSeries.defaultOptions = merge(Scatter3D.defaultOptions, {
    lineWidth: 2,
    marker: { enabled: false },
    // Points are found by their projected position, so hovering the line works
    findNearestPointBy: 'xy',
    stickyTracking: true,
    threshold: null,
    states: { hover: { lineWidthPlus: 1 } },
    dropLines: { enabled: false, every: 1, width: 1, dashStyle: 'Dot', opacity: 0.5 },
    floorProjection: { enabled: false, width: 1, dashStyle: 'Solid', opacity: 0.35 },
    tooltip: {
      headerFormat: '<span style="color:{point.color}">●</span> <b>{series.name}</b><br/>',
      pointFormat: 'x: {point.x}<br/>y: {point.y}<br/>z: {point.z}'
    }
  });
  // scatter3d hovers by marker only; a line needs the k-d tree
  Line3DSeries.prototype.directTouch = false;
  Line3DSeries.prototype.takeOrdinalPosition = false;

  /**
   * Monotone cubic (Fritsch-Carlson) values for y along a run: between two points the
   * curve never goes above or below both of them, so it shows no value that isn't there.
   */
  function monotoneY(run, steps) {
    const n = run.length, y = run.map((p) => p.y), d = [], m = new Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) d.push(y[i + 1] - y[i]);
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    if (n > 1) { m[0] = d[0]; m[n - 1] = d[n - 2]; }
    for (let i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
      const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
    }
    const out = [y[0]];
    for (let i = 0; i < n - 1; i++) {
      for (let k = 1; k <= steps; k++) {
        const t = k / steps, t2 = t * t, t3 = t2 * t;
        out.push((2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * m[i] +
          (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * m[i + 1]);
      }
    }
    return out;
  }

  class Spline3DSeries extends Line3DSeries {
    curve3d() {
      const steps = Math.max(1, Math.round(pick(this.options.splineResolution, 16)));
      const mono = this.options.monotoneY;
      return segments(this).map((run) => {
        const c = catmullRom(run, steps);
        if (mono && run.length > 2 && c.length === (run.length - 1) * steps + 1) {
          const ys = monotoneY(run, steps);
          c.forEach((p, i) => { p.y = ys[i]; });
        }
        return c;
      });
    }
  }
  // monotoneY: smooth in x and z, but y never overshoots between two points
  Spline3DSeries.defaultOptions = merge(Line3DSeries.defaultOptions, { splineResolution: 16, monotoneY: false });

  /** Project points in 3D plot space ({x, y, z} in axis pixels) with a chart's camera; returns {plotX, plotY}. */
  H.project3d = (chart, pts) => project({ options: {}, chart: chart, index: 0 }, pts);

  H.SeriesRegistry.registerSeriesType('line3d', Line3DSeries);
  H.SeriesRegistry.registerSeriesType('spline3d', Spline3DSeries);
}(Highcharts));
