/**
 * Highcharts 3D line and spline series module
 *
 * Adds two series types to Highcharts 3D:
 *
 * - `line3d`: a line through points in 3D space, each point given as
 *   `[x, y, z]` or `{ x, y, z }`, like `scatter3d`.
 * - `spline3d`: the same line, drawn as a smooth curve.
 *
 * The line rotates with the chart, because the points are projected by the
 * same 3D code as `scatter3d`. The spline uses the regular `spline` series
 * smoothing on the projected points.
 *
 * Requires highcharts.js and highcharts-3d.js.
 *
 * License: www.highcharts.com/license
 */
(function (factory) {
    if (typeof module === 'object' && module.exports) {
        factory.default = factory;
        module.exports = factory;
    } else {
        factory(Highcharts);
    }
}(function (Highcharts) {
    'use strict';

    const { extend, merge, seriesTypes } = Highcharts;
    const { scatter3d: Scatter3DSeries, spline: SplineSeries } = seriesTypes;

    if (!Scatter3DSeries) {
        throw new Error('line3d.js requires highcharts-3d.js');
    }

    /* *
     *
     *  Line 3D
     *
     * */

    /**
     * A line series in a 3D chart. It is a `scatter3d` series that draws a
     * line through its points and hides the markers.
     *
     * @extends scatter3d
     */
    class Line3DSeries extends Scatter3DSeries {}

    Line3DSeries.defaultOptions = merge(Scatter3DSeries.defaultOptions, {
        lineWidth: 2,
        marker: {
            enabled: false
        },
        // Find the hovered point by its projected (on-screen) position
        findNearestPointBy: 'xy',
        stickyTracking: true,
        states: {
            hover: {
                lineWidthPlus: 1
            }
        }
    });

    extend(Line3DSeries.prototype, {
        // Unlike scatter3d, use the k-d tree, so the line can be hovered
        // between markers. The tree works on the projected plotX and plotY.
        directTouch: false,
        // Scatter tracks its markers only, and line3d hides them. Track the
        // line itself instead (the graph path drawn wider), so a line can be
        // hovered when stickyTracking is off.
        drawTracker: Highcharts.Series.prototype.drawTracker
    });

    /* *
     *
     *  Spline 3D
     *
     * */

    /**
     * A smooth line series in a 3D chart.
     *
     * @extends line3d
     */
    class Spline3DSeries extends Line3DSeries {}

    extend(Spline3DSeries.prototype, {
        // Reuse the curve of the regular spline series. The line series calls
        // getPointSpline for each point when a series has it.
        getPointSpline: SplineSeries.prototype.getPointSpline
    });

    /* *
     *
     *  Registry
     *
     * */

    Highcharts.SeriesRegistry.registerSeriesType('line3d', Line3DSeries);
    Highcharts.SeriesRegistry.registerSeriesType('spline3d', Spline3DSeries);
}));
