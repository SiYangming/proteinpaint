import {
  CELL_TYPE_COLORS,
  Circle_default,
  Feature_default,
  Vector_default,
  Vector_default2
} from "./chunk-VA7IKELC.js";
import {
  ERROR_THRESHOLD,
  EventType_default,
  Event_default,
  Fill_default,
  ImageState_default,
  Image_default,
  Layer_default,
  Layer_default2,
  Map_default,
  Projection_default,
  Source_default,
  Stroke_default,
  Style_default,
  Triangulation_default,
  ViewHint_default,
  View_default,
  apply,
  calculateSourceResolution,
  ceil,
  compose,
  containsCoordinate,
  containsExtent,
  decode,
  equals2 as equals,
  equivalent,
  fromExtent,
  fromUserExtent,
  getCenter,
  getForViewAndSize,
  getHeight,
  getIntersection,
  getWidth,
  intersects,
  isEmpty2 as isEmpty,
  linearFindNearest,
  listen,
  render,
  unlistenByKey
} from "./chunk-D3JA4HBX.js";
import {
  sayerror
} from "./chunk-DG5GNQSU.js";
import "./chunk-FTRQE7MV.js";
import "./chunk-AHPCXZV3.js";
import "./chunk-BJT3DRV6.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import {
  dofetch3
} from "./chunk-QCLZ5DUA.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-O3WSBXEW.js";
import "./chunk-PTSFZXIV.js";
import "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// ../node_modules/ol/renderer/canvas/ImageLayer.js
var CanvasImageLayerRenderer = class extends Layer_default2 {
  /**
   * @param {import("../../layer/Image.js").default<import("../../source/Image.js").default>} imageLayer Image layer.
   */
  constructor(imageLayer) {
    super(imageLayer);
    this.image = null;
    this.renderedSourceRevision_ = 0;
    this.renderedRotation = 0;
  }
  /**
   * @return {import('../../DataTile.js').ImageLike|null} Image.
   */
  getImage() {
    return !this.image ? null : this.image.getImage();
  }
  /**
   * Determine whether render should be called.
   * @param {import("../../Map.js").FrameState} frameState Frame state.
   * @return {boolean} Layer is ready to be rendered.
   * @override
   */
  prepareFrame(frameState) {
    const layerState = frameState.layerStatesArray[frameState.layerIndex];
    const pixelRatio = frameState.pixelRatio;
    const viewState = frameState.viewState;
    const viewResolution = viewState.resolution;
    const imageSource = this.getLayer().getSource();
    const hints = frameState.viewHints;
    let renderedExtent = (
      /** @type {import("../../extent.js").Extent} */
      frameState.extent
    );
    if (layerState.extent !== void 0) {
      renderedExtent = getIntersection(
        renderedExtent,
        fromUserExtent(layerState.extent, viewState.projection)
      );
    }
    if (!hints[ViewHint_default.ANIMATING] && !hints[ViewHint_default.INTERACTING] && !isEmpty(renderedExtent)) {
      if (imageSource) {
        if (!/** @type {{rendered: (boolean|undefined)}} */
        /** @type {unknown} */
        this.getLayer().rendered && this.renderedSourceRevision_ !== imageSource.getRevision()) {
          this.image = null;
        }
        this.renderedSourceRevision_ = imageSource.getRevision();
        const projection = viewState.projection;
        const image = imageSource.getImage(
          renderedExtent,
          viewResolution,
          pixelRatio,
          projection
        );
        if (image) {
          if (this.loadImage(image)) {
            this.image = image;
            this.renderedRotation = this.sourceRotates() ? viewState.rotation : 0;
          } else if (image.getState() === ImageState_default.EMPTY) {
            this.image = null;
          }
        }
      } else {
        this.image = null;
      }
    }
    return !!this.image;
  }
  /**
   * @param {import("../../pixel.js").Pixel} pixel Pixel.
   * @return {Uint8ClampedArray|null} Data at the pixel location.
   * @override
   */
  getData(pixel) {
    const frameState = this.frameState;
    if (!frameState || !this.image) {
      return null;
    }
    const layer = this.getLayer();
    const coordinate = apply(
      frameState.pixelToCoordinateTransform,
      pixel.slice()
    );
    const layerExtent = layer.getExtent();
    if (layerExtent) {
      if (!containsCoordinate(layerExtent, coordinate)) {
        return null;
      }
    }
    const imageExtent = this.image.getExtent();
    const img = this.image.getImage();
    if (!img) {
      return null;
    }
    const imageRotation = this.renderedRotation;
    if (imageRotation !== 0) {
      const imageCenter = getCenter(imageExtent);
      const cosRotation = Math.cos(-imageRotation);
      const sinRotation = Math.sin(-imageRotation);
      const deltaX = coordinate[0] - imageCenter[0];
      const deltaY = coordinate[1] - imageCenter[1];
      coordinate[0] = imageCenter[0] + cosRotation * deltaX - sinRotation * deltaY;
      coordinate[1] = imageCenter[1] + sinRotation * deltaX + cosRotation * deltaY;
    }
    const imageMapWidth = getWidth(imageExtent);
    const col = Math.floor(
      img.width * ((coordinate[0] - imageExtent[0]) / imageMapWidth)
    );
    if (col < 0 || col >= img.width) {
      return null;
    }
    const imageMapHeight = getHeight(imageExtent);
    const row = Math.floor(
      img.height * ((imageExtent[3] - coordinate[1]) / imageMapHeight)
    );
    if (row < 0 || row >= img.height) {
      return null;
    }
    return this.getImageData(img, col, row);
  }
  /**
   * Render the layer.
   * @param {import("../../Map.js").FrameState} frameState Frame state.
   * @param {HTMLElement} target Target that may be used to render content to.
   * @return {HTMLElement} The rendered element.
   * @override
   */
  renderFrame(frameState, target) {
    const image = this.image;
    if (!image) {
      return this.getContainerElement();
    }
    const imageExtent = image.getExtent();
    const imageResolution = image.getResolution();
    const [imageResolutionX, imageResolutionY] = Array.isArray(imageResolution) ? imageResolution : [imageResolution, imageResolution];
    const imagePixelRatio = image.getPixelRatio();
    const imageRotation = this.renderedRotation;
    const imageSource = this.getLayer().getSource();
    const sourceRotates = this.sourceRotates();
    const layerState = frameState.layerStatesArray[frameState.layerIndex];
    const pixelRatio = frameState.pixelRatio;
    const viewState = frameState.viewState;
    const viewCenter = viewState.center;
    const viewResolution = viewState.resolution;
    const viewRotation = viewState.rotation;
    const scaleX = pixelRatio * imageResolutionX / (viewResolution * imagePixelRatio);
    const scaleY = pixelRatio * imageResolutionY / (viewResolution * imagePixelRatio);
    this.prepareContainer(frameState, target);
    const width = this.getCanvasContext().canvas.width;
    const height = this.getCanvasContext().canvas.height;
    const context = this.getRenderContext(frameState);
    let clipped = false;
    let render2 = true;
    if (layerState.extent) {
      const layerExtent = fromUserExtent(
        layerState.extent,
        viewState.projection
      );
      const frameExtent = (
        /** @type {import("../../extent.js").Extent} */
        frameState.extent
      );
      render2 = intersects(layerExtent, frameExtent);
      clipped = render2 && !containsExtent(layerExtent, frameExtent);
      if (clipped) {
        this.clipUnrotated(context, frameState, layerExtent);
      }
    }
    const img = image.getImage();
    if (!img) {
      return this.getContainerElement();
    }
    let transform, dw, dh;
    if (!sourceRotates) {
      transform = compose(
        this.tempTransform,
        width / 2,
        height / 2,
        scaleX,
        scaleY,
        0,
        imagePixelRatio * (imageExtent[0] - viewCenter[0]) / imageResolutionX,
        imagePixelRatio * (viewCenter[1] - imageExtent[3]) / imageResolutionY
      );
      dw = img.width * transform[0];
      dh = img.height * transform[3];
    } else {
      const scale = pixelRatio / viewResolution;
      const cosRotation = Math.cos(viewRotation);
      const sinRotation = Math.sin(viewRotation);
      const imageCenter = getCenter(imageExtent);
      const centerX = imageCenter[0] - viewCenter[0];
      const centerY = imageCenter[1] - viewCenter[1];
      transform = compose(
        this.tempTransform,
        width / 2 + scale * (cosRotation * centerX + sinRotation * centerY),
        height / 2 + scale * (sinRotation * centerX - cosRotation * centerY),
        scaleX,
        scaleY,
        viewRotation - imageRotation,
        -img.width / 2,
        -img.height / 2
      );
      dw = img.width * scaleX;
      dh = img.height * scaleY;
    }
    this.renderedResolution = imageResolutionY * pixelRatio / imagePixelRatio;
    if (!imageSource?.getInterpolate() && (!sourceRotates || viewRotation === imageRotation)) {
      context.imageSmoothingEnabled = false;
    }
    this.preRender(context, frameState);
    if (render2 && dw >= 0.5 && dh >= 0.5) {
      const opacity = layerState.opacity;
      if (!sourceRotates) {
        const dx = transform[4];
        const dy = transform[5];
        if (opacity !== 1) {
          context.save();
          context.globalAlpha = opacity;
        }
        context.drawImage(img, 0, 0, img.width, img.height, dx, dy, dw, dh);
        if (opacity !== 1) {
          context.restore();
        }
      } else {
        context.save();
        if (opacity !== 1) {
          context.globalAlpha = opacity;
        }
        context.setTransform(
          transform[0],
          transform[1],
          transform[2],
          transform[3],
          transform[4],
          transform[5]
        );
        context.drawImage(img, 0, 0);
        context.restore();
      }
    }
    this.postRender(this.getCanvasContext(), frameState);
    if (clipped) {
      context.restore();
    }
    context.imageSmoothingEnabled = true;
    return this.getContainerElement();
  }
};
var ImageLayer_default = CanvasImageLayerRenderer;

// ../node_modules/ol/layer/BaseImage.js
var BaseImageLayer = class extends Layer_default {
  /**
   * @param {Options<ImageSourceType>} [options] Layer options.
   */
  constructor(options) {
    options = options ? options : {};
    super(options);
  }
};
var BaseImage_default = BaseImageLayer;

// ../node_modules/ol/layer/Image.js
var ImageLayer = class extends BaseImage_default {
  /**
   * @param {import("./BaseImage.js").Options<ImageSourceType>} [options] Layer options.
   */
  constructor(options) {
    super(options);
  }
  /**
   * @override
   */
  createRenderer() {
    return new ImageLayer_default(this);
  }
  /**
   * Get data for a pixel location.  A four element RGBA array will be returned.  For requests outside the
   * layer extent, `null` will be returned.  Data for an image can only be retrieved if the
   * source's `crossOrigin` property is set.
   *
   * ```js
   * // display layer data on every pointer move
   * map.on('pointermove', (event) => {
   *   console.log(layer.getData(event.pixel));
   * });
   * ```
   * @param {import("../pixel.js").Pixel} pixel Pixel.
   * @return {Uint8ClampedArray|Uint8Array|Float32Array|DataView|null} Pixel data.
   * @api
   * @override
   */
  getData(pixel) {
    return super.getData(pixel);
  }
};
var Image_default2 = ImageLayer;

// ../node_modules/ol/resolution.js
function fromResolutionLike(resolution) {
  if (Array.isArray(resolution)) {
    return Math.min(...resolution);
  }
  return resolution;
}

// ../node_modules/ol/reproj/Image.js
var ReprojImage = class extends Image_default {
  /**
   * @param {import("../proj/Projection.js").default} sourceProj Source projection (of the data).
   * @param {import("../proj/Projection.js").default} targetProj Target projection.
   * @param {import("../extent.js").Extent} targetExtent Target extent.
   * @param {number} targetResolution Target resolution.
   * @param {number} pixelRatio Pixel ratio.
   * @param {FunctionType} getImageFunction
   *     Function returning source images (extent, resolution, pixelRatio).
   * @param {boolean} interpolate Use linear interpolation when resampling.
   */
  constructor(sourceProj, targetProj, targetExtent, targetResolution, pixelRatio, getImageFunction, interpolate) {
    let maxSourceExtent = sourceProj.getExtent();
    if (maxSourceExtent && sourceProj.canWrapX()) {
      maxSourceExtent = maxSourceExtent.slice();
      maxSourceExtent[0] = -Infinity;
      maxSourceExtent[2] = Infinity;
    }
    let maxTargetExtent = targetProj.getExtent();
    if (maxTargetExtent && targetProj.canWrapX()) {
      maxTargetExtent = maxTargetExtent.slice();
      maxTargetExtent[0] = -Infinity;
      maxTargetExtent[2] = Infinity;
    }
    const limitedTargetExtent = maxTargetExtent ? getIntersection(targetExtent, maxTargetExtent) : targetExtent;
    const targetCenter = getCenter(limitedTargetExtent);
    const sourceResolution = calculateSourceResolution(
      sourceProj,
      targetProj,
      targetCenter,
      targetResolution
    );
    const errorThresholdInPixels = ERROR_THRESHOLD;
    const triangulation = new Triangulation_default(
      sourceProj,
      targetProj,
      limitedTargetExtent,
      maxSourceExtent,
      sourceResolution * errorThresholdInPixels,
      targetResolution
    );
    const sourceExtent = triangulation.calculateSourceExtent();
    const sourceImage = isEmpty(sourceExtent) ? null : getImageFunction(sourceExtent, sourceResolution, pixelRatio);
    const state = sourceImage ? ImageState_default.IDLE : ImageState_default.EMPTY;
    const sourcePixelRatio = sourceImage ? sourceImage.getPixelRatio() : 1;
    super(targetExtent, targetResolution, sourcePixelRatio, state);
    this.targetProj_ = targetProj;
    this.maxSourceExtent_ = maxSourceExtent;
    this.triangulation_ = triangulation;
    this.targetResolution_ = targetResolution;
    this.targetExtent_ = targetExtent;
    this.sourceImage_ = sourceImage;
    this.sourcePixelRatio_ = sourcePixelRatio;
    this.interpolate_ = interpolate;
    this.canvas_ = null;
    this.sourceListenerKey_ = null;
  }
  /**
   * Clean up.
   * @override
   */
  disposeInternal() {
    if (this.state == ImageState_default.LOADING) {
      this.unlistenSource_();
    }
    super.disposeInternal();
  }
  /**
   * @return {HTMLCanvasElement|OffscreenCanvas|null} Image.
   * @override
   */
  getImage() {
    return this.canvas_;
  }
  /**
   * @return {import("../proj/Projection.js").default} Projection.
   */
  getProjection() {
    return this.targetProj_;
  }
  /**
   * @private
   */
  reproject_() {
    const sourceImage = this.sourceImage_;
    if (!sourceImage) {
      return;
    }
    const sourceState = sourceImage.getState();
    if (sourceState == ImageState_default.LOADED) {
      const width = getWidth(this.targetExtent_) / this.targetResolution_;
      const height = getHeight(this.targetExtent_) / this.targetResolution_;
      const image = sourceImage.getImage();
      if (!image) {
        return;
      }
      this.canvas_ = render(
        width,
        height,
        this.sourcePixelRatio_,
        fromResolutionLike(sourceImage.getResolution()),
        this.maxSourceExtent_,
        this.targetResolution_,
        this.targetExtent_,
        this.triangulation_,
        [
          {
            extent: sourceImage.getExtent(),
            image
          }
        ],
        0,
        void 0,
        this.interpolate_,
        true
      );
    }
    this.state = sourceState;
    this.changed();
  }
  /**
   * Load not yet loaded URI.
   * @override
   */
  load() {
    if (this.state == ImageState_default.IDLE) {
      const sourceImage = this.sourceImage_;
      if (!sourceImage) {
        return;
      }
      this.state = ImageState_default.LOADING;
      this.changed();
      const sourceState = sourceImage.getState();
      if (sourceState == ImageState_default.LOADED || sourceState == ImageState_default.ERROR) {
        this.reproject_();
      } else {
        this.sourceListenerKey_ = listen(sourceImage, EventType_default.CHANGE, () => {
          const sourceState2 = sourceImage.getState();
          if (sourceState2 == ImageState_default.LOADED || sourceState2 == ImageState_default.ERROR) {
            this.unlistenSource_();
            this.reproject_();
          }
        });
        sourceImage.load();
      }
    }
  }
  /**
   * @private
   */
  unlistenSource_() {
    unlistenByKey(
      /** @type {!import("../events.js").EventsKey} */
      this.sourceListenerKey_
    );
    this.sourceListenerKey_ = null;
  }
};
var Image_default3 = ReprojImage;

// ../node_modules/ol/source/common.js
var DECIMALS = 4;

// ../node_modules/ol/source/Image.js
var ImageSourceEventType = {
  /**
   * Triggered when an image starts loading.
   * @event module:ol/source/Image.ImageSourceEvent#imageloadstart
   * @api
   */
  IMAGELOADSTART: "imageloadstart",
  /**
   * Triggered when an image finishes loading.
   * @event module:ol/source/Image.ImageSourceEvent#imageloadend
   * @api
   */
  IMAGELOADEND: "imageloadend",
  /**
   * Triggered if image loading results in an error.
   * @event module:ol/source/Image.ImageSourceEvent#imageloaderror
   * @api
   */
  IMAGELOADERROR: "imageloaderror"
};
var ImageSourceEvent = class extends Event_default {
  /**
   * @param {string} type Type.
   * @param {import("../Image.js").default} image The image.
   */
  constructor(type, image) {
    super(type);
    this.image = image;
  }
};
var ImageSource = class extends Source_default {
  /**
   * @param {Options} options Single image source options.
   */
  constructor(options) {
    super({
      attributions: options.attributions,
      projection: options.projection,
      state: options.state,
      interpolate: options.interpolate !== void 0 ? options.interpolate : true
    });
    this.on;
    this.once;
    this.un;
    this.loader = options.loader || null;
    this.resolutions_ = options.resolutions !== void 0 ? options.resolutions : null;
    this.reprojectedImage_ = null;
    this.reprojectedRevision_ = 0;
    this.image = null;
    this.wantedExtent_;
    this.wantedResolution_;
    this.static_ = options.loader ? options.loader.length === 0 : false;
    this.wantedProjection_ = null;
  }
  /**
   * @return {Array<number>|null} Resolutions.
   * @override
   */
  getResolutions() {
    return this.resolutions_;
  }
  /**
   * @param {Array<number>|null} resolutions Resolutions.
   */
  setResolutions(resolutions) {
    this.resolutions_ = resolutions;
  }
  /**
   * @protected
   * @param {number} resolution Resolution.
   * @return {number} Resolution.
   */
  findNearestResolution(resolution) {
    const resolutions = this.getResolutions();
    if (resolutions) {
      const idx = linearFindNearest(resolutions, resolution, 0);
      resolution = resolutions[idx];
    }
    return resolution;
  }
  /**
   * @param {import("../extent.js").Extent} extent Extent.
   * @param {number} resolution Resolution.
   * @param {number} pixelRatio Pixel ratio.
   * @param {import("../proj/Projection.js").default} projection Projection.
   * @return {import("../Image.js").default|null} Single image.
   */
  getImage(extent, resolution, pixelRatio, projection) {
    const sourceProjection = this.getProjection();
    if (!sourceProjection || !projection || equivalent(sourceProjection, projection)) {
      if (sourceProjection) {
        projection = sourceProjection;
      }
      return this.getImageInternal(extent, resolution, pixelRatio, projection);
    }
    if (this.reprojectedImage_) {
      if (this.reprojectedRevision_ == this.getRevision() && equivalent(this.reprojectedImage_.getProjection(), projection) && this.reprojectedImage_.getResolution() == resolution && equals(this.reprojectedImage_.getExtent(), extent)) {
        return this.reprojectedImage_;
      }
      this.reprojectedImage_.dispose();
      this.reprojectedImage_ = null;
    }
    this.reprojectedImage_ = new Image_default3(
      sourceProjection,
      projection,
      extent,
      resolution,
      pixelRatio,
      (extent2, resolution2, pixelRatio2) => (
        /** @type {import("../Image.js").default|null} */
        this.getImageInternal(
          extent2,
          resolution2,
          pixelRatio2,
          sourceProjection
        )
      ),
      this.getInterpolate()
    );
    this.reprojectedRevision_ = this.getRevision();
    return this.reprojectedImage_;
  }
  /**
   * @abstract
   * @param {import("../extent.js").Extent} extent Extent.
   * @param {number} resolution Resolution.
   * @param {number} pixelRatio Pixel ratio.
   * @param {import("../proj/Projection.js").default} projection Projection.
   * @return {import("../Image.js").default|null} Single image.
   * @protected
   */
  getImageInternal(extent, resolution, pixelRatio, projection) {
    if (this.loader) {
      const requestExtent = getRequestExtent(extent, resolution, pixelRatio, 1);
      const requestResolution = this.findNearestResolution(resolution);
      if (this.image && (this.static_ || this.wantedProjection_ === projection && (this.wantedExtent_ && containsExtent(this.wantedExtent_, requestExtent) || containsExtent(this.image.getExtent(), requestExtent)) && (this.wantedResolution_ && fromResolutionLike(this.wantedResolution_) === requestResolution || fromResolutionLike(this.image.getResolution()) === requestResolution))) {
        return this.image;
      }
      this.wantedProjection_ = projection;
      this.wantedExtent_ = requestExtent;
      this.wantedResolution_ = requestResolution;
      this.image = new Image_default(
        requestExtent,
        requestResolution,
        pixelRatio,
        this.loader
      );
      this.image.addEventListener(
        EventType_default.CHANGE,
        /** @type {import("../events.js").ListenerFunction} */
        this.handleImageChange.bind(this)
      );
    }
    return this.image;
  }
  /**
   * Handle image change events.
   * @param {import("../events/Event.js").default} event Event.
   * @protected
   */
  handleImageChange(event) {
    const image = (
      /** @type {import("../Image.js").default} */
      event.target
    );
    let type;
    switch (image.getState()) {
      case ImageState_default.LOADING:
        this.loading = true;
        type = ImageSourceEventType.IMAGELOADSTART;
        break;
      case ImageState_default.LOADED:
        this.loading = false;
        type = ImageSourceEventType.IMAGELOADEND;
        break;
      case ImageState_default.ERROR:
        this.loading = false;
        type = ImageSourceEventType.IMAGELOADERROR;
        break;
      default:
        return;
    }
    if (this.hasListener(type)) {
      this.dispatchEvent(new ImageSourceEvent(type, image));
    }
  }
};
function defaultImageLoadFunction(image, src) {
  image.getImage().src = src;
}
function getRequestExtent(extent, resolution, pixelRatio, ratio) {
  const imageResolution = resolution / pixelRatio;
  const center = getCenter(extent);
  const viewWidth = ceil(getWidth(extent) / imageResolution, DECIMALS);
  const viewHeight = ceil(getHeight(extent) / imageResolution, DECIMALS);
  const marginWidth = ceil((ratio - 1) * viewWidth / 2, DECIMALS);
  const requestWidth = viewWidth + 2 * marginWidth;
  const marginHeight = ceil((ratio - 1) * viewHeight / 2, DECIMALS);
  const requestHeight = viewHeight + 2 * marginHeight;
  return getForViewAndSize(center, imageResolution, 0, [
    requestWidth,
    requestHeight
  ]);
}
var Image_default4 = ImageSource;

// ../node_modules/ol/source/static.js
function createLoader(options) {
  const load = options.load || decode;
  const extent = options.imageExtent;
  const crossOrigin = options.crossOrigin ?? null;
  return () => {
    const image = new Image();
    image.crossOrigin = crossOrigin;
    if (options.referrerPolicy !== void 0) {
      image.referrerPolicy = options.referrerPolicy;
    }
    return load(image, options.url).then((image2) => {
      const resolutionX = getWidth(extent) / image2.width;
      const resolutionY = getHeight(extent) / image2.height;
      const resolution = resolutionX !== resolutionY ? [resolutionX, resolutionY] : resolutionY;
      return { image: image2, extent, resolution, pixelRatio: 1 };
    });
  };
}

// ../node_modules/ol/source/ImageStatic.js
var Static = class extends Image_default4 {
  /**
   * @param {Options} options ImageStatic options.
   */
  constructor(options) {
    const crossOrigin = options.crossOrigin !== void 0 ? options.crossOrigin : null;
    const imageLoadFunction = options.imageLoadFunction !== void 0 ? options.imageLoadFunction : defaultImageLoadFunction;
    super({
      attributions: options.attributions,
      interpolate: options.interpolate,
      projection: options.projection
    });
    this.url_ = options.url;
    this.imageExtent_ = options.imageExtent;
    this.image = null;
    this.image = new Image_default(
      this.imageExtent_,
      void 0,
      1,
      createLoader({
        url: options.url,
        imageExtent: options.imageExtent,
        crossOrigin,
        referrerPolicy: options.referrerPolicy,
        load: (image2, src) => {
          const wrapper = (
            /** @type {import("../Image.js").default} */
            this.image
          );
          wrapper.setImage(image2);
          imageLoadFunction(wrapper, src);
          return decode(image2);
        }
      })
    );
    const image = this.image;
    image.addEventListener(
      EventType_default.CHANGE,
      /** @type {import("../events.js").ListenerFunction} */
      this.handleImageChange.bind(this)
    );
  }
  /**
   * Returns the image extent
   * @return {import("../extent.js").Extent} image extent.
   * @api
   */
  getImageExtent() {
    return this.imageExtent_;
  }
  /**
   * @param {import("../extent.js").Extent} extent Extent.
   * @param {number} resolution Resolution.
   * @param {number} pixelRatio Pixel ratio.
   * @param {import("../proj/Projection.js").default} projection Projection.
   * @return {import("../Image.js").default|null} Single image.
   * @override
   */
  getImageInternal(extent, resolution, pixelRatio, projection) {
    const image = this.image;
    if (image && intersects(extent, image.getExtent())) {
      return image;
    }
    return null;
  }
  /**
   * Return the URL used for this image source.
   * @return {string} URL.
   * @api
   */
  getUrl() {
    return this.url_;
  }
};
var ImageStatic_default = Static;

// plots/w2/visium.direct.ts
var EXPR_RGB = "255, 0, 0";
var SHADES = 8;
function dominantType(props, i, types) {
  let best = -1;
  let max = 0;
  for (const [k, t] of types.entries()) {
    const v = props[t]?.[i];
    if (v != null && v > max) {
      max = v;
      best = k;
    }
  }
  return best;
}
function maxOverSpots(counts, ids) {
  let max = 0;
  for (const id of ids) max = Math.max(max, counts.get(id) || 0);
  return max;
}
function unknownTypes(filter, types) {
  return (filter || []).filter((t) => !types.includes(t));
}
var PRESENT = 0.01;
function spotMark(props, i, types, shown) {
  const k = dominantType(props, i, types);
  if (k >= 0 && shown.includes(types[k])) return { type: types[k], shape: "circle" };
  if (shown.length == 1 && (props[shown[0]]?.[i] ?? 0) >= PRESENT) return { type: shown[0], shape: "square" };
  return null;
}
function shadeColor(rgb, p) {
  const t = 0.15 + 0.85 * Math.min(1, Math.max(0, p));
  const c = rgb.split(",").map((v) => Math.round(Number(v) * t + 255 * (1 - t)));
  return `rgba(${c.join(", ")}, 0.9)`;
}
function pieSlices(values, r) {
  const total = values.reduce((a, v) => a + v, 0);
  let a0 = 0;
  return values.map((v) => {
    const a1 = a0 + v / total * 2 * Math.PI;
    const pt = (a) => `${r + r * Math.sin(a)} ${r - r * Math.cos(a)}`;
    const d = v / total > 0.9999 ? `M ${r} 0 A ${r} ${r} 0 1 1 ${r} ${2 * r} A ${r} ${r} 0 1 1 ${r} 0 Z` : `M ${r} ${r} L ${pt(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${pt(a1)} Z`;
    a0 = a1;
    return d;
  });
}
function clampOpacity(x) {
  const n = Number(x);
  return x == null || x === "" || Number.isNaN(n) ? 1 : Math.min(1, Math.max(0, n));
}
async function init(opts, holder) {
  holder = holder.append("div");
  const loading = holder.append("div").style("margin", "20px").text("Loading spots \u2026");
  try {
    const spots = await dofetch3(`visium/spots?${opts.query}`);
    if (!spots || spots.error || spots.status === "error")
      throw spots?.error || "failed to load spots";
    const { width: w, height: h } = spots;
    let host = sessionStorage.getItem("hostURL") || window.testHost || "";
    while (host.endsWith("/")) host = host.slice(0, -1);
    const extent = [0, 0, w, h];
    const projection = new Projection_default({ code: "visium-px", units: "pixels", extent });
    const types = Object.keys(spots.proportions);
    const typeRgb = Object.fromEntries(types.map((t, i) => [t, CELL_TYPE_COLORS[i % CELL_TYPE_COLORS.length]]));
    const shown = opts.cellTypeFilter?.length ? types.filter((t) => opts.cellTypeFilter.includes(t)) : types;
    const genes = (opts.geneExpression || "").split(",").map((s) => s.trim()).filter(Boolean);
    const counts = /* @__PURE__ */ new Map();
    const perGene = {};
    for (const g of genes) {
      const r = await dofetch3(`visium/genecounts?${opts.query}&gene=${encodeURIComponent(g)}`);
      if (r?.error) {
        sayerror(holder, `${g}: ${r.error}`);
        continue;
      }
      perGene[g] = r.cells;
      for (const [id, n] of Object.entries(r.cells))
        counts.set(id, (counts.get(id) || 0) + n);
    }
    const maxCount = maxOverSpots(counts, spots.ids);
    const byDominant = !!opts.showCellTypes && types.length > 0;
    const unknown = unknownTypes(opts.cellTypeFilter, types);
    if (byDominant && unknown.length)
      sayerror(
        holder,
        `Unknown cell type${unknown.length > 1 ? "s" : ""}: ${unknown.join(", ")}. Available: ${types.join(", ")}`
      );
    const byExpression = !byDominant && !opts.hideExpressionFills && maxCount > 0;
    const spotStroke = new Stroke_default({ color: "rgba(255,255,255,0.7)", width: 0.5 });
    const marks = byDominant ? spots.ids.map((_, i) => spotMark(spots.proportions, i, types, shown)) : [];
    const features = spots.ids.map((id, i) => {
      const cx = spots.x[i];
      const cy = h - spots.y[i];
      const mark = marks[i];
      const geom = mark?.shape == "square" ? fromExtent([cx - spots.radius, cy - spots.radius, cx + spots.radius, cy + spots.radius]) : new Circle_default([cx, cy], spots.radius);
      const f = new Feature_default(geom);
      f.set("i", i);
      let style = new Style_default({ stroke: spotStroke, fill: new Fill_default({ color: "rgba(0,0,0,0)" }) });
      if (byDominant) {
        if (mark) {
          const p = spots.proportions[mark.type][i];
          const color = shadeColor(typeRgb[mark.type], mark.shape == "square" ? Math.max(p, 0.3) : p);
          style = new Style_default({ stroke: spotStroke, fill: new Fill_default({ color }) });
        }
      } else if (byExpression) {
        const n = counts.get(id) || 0;
        if (n > 0) {
          const shade = Math.max(1, Math.ceil(Math.log1p(n) / Math.log1p(maxCount) * SHADES));
          style = new Style_default({
            stroke: spotStroke,
            fill: new Fill_default({ color: `rgba(${EXPR_RGB}, ${shade / SHADES * 0.85})` })
          });
        }
      }
      f.setStyle(style);
      return f;
    });
    loading.remove();
    const mapDiv = holder.append("div").style("position", "relative").style("width", opts.width || "100%").style("height", opts.height || "70vh");
    const map = new Map_default({
      target: mapDiv.node(),
      layers: [
        new Image_default2({
          opacity: clampOpacity(opts.imageOpacity),
          source: new ImageStatic_default({
            url: `${host}/visium/image?${opts.query}`,
            imageExtent: extent,
            projection,
            crossOrigin: "anonymous"
          })
        }),
        new Vector_default({ source: new Vector_default2({ features }) })
      ],
      view: new View_default({ projection, extent, showFullExtent: true, constrainOnlyCenter: true, maxZoom: 6 })
    });
    map.getView().fit(extent);
    const legend = mapDiv.append("div").attr("data-testid", "sjpp-visium-typelegend").style("position", "absolute").style("top", "50px").style("left", "8px").style("z-index", "10").style("background", "rgba(255,255,255,0.85)").style("padding", "4px 6px").style("font-size", "0.8em").style("display", byDominant && shown.length > 0 || byExpression ? "block" : "none");
    if (byDominant) {
      const n = {};
      const sq = {};
      for (const m of marks)
        if (m) (m.shape == "circle" ? n : sq)[m.type] = ((m.shape == "circle" ? n : sq)[m.type] || 0) + 1;
      const squares = shown.length == 1 && types.length > 1;
      legend.append("div").style("margin-bottom", "2px").text("Dominant cell type; darker = higher %");
      if (squares) legend.append("div").style("margin-bottom", "2px").text("\u25CF dominant   \u25A0 present, not dominant");
      for (const t of [...shown].sort((a, b) => (n[b] || 0) - (n[a] || 0))) {
        const row = legend.append("div");
        row.append("span").style("display", "inline-block").style("width", "10px").style("height", "10px").style("margin-right", "4px").style("background", `rgb(${typeRgb[t]})`);
        row.append("span").text(squares ? `${t} (${n[t] || 0} / ${sq[t] || 0})` : `${t} (${n[t] || 0})`);
      }
    } else if (byExpression) {
      legend.text(`${genes.join(" + ")}: 1 \u2013 ${maxCount} counts`);
      legend.append("div").style("height", "8px").style("background", `linear-gradient(to right, rgba(${EXPR_RGB},0.1), rgb(${EXPR_RGB}))`);
    }
    const tip = mapDiv.append("div").attr("data-testid", "sjpp-visium-tooltip").style("position", "absolute").style("pointer-events", "none").style("z-index", "20").style("background", "white").style("border", "1px solid #aaa").style("padding", "4px 6px").style("font-size", "0.8em").style("display", "none");
    map.on("pointermove", (evt) => {
      const f = map.forEachFeatureAtPixel(evt.pixel, (f2) => f2);
      if (!f) return void tip.style("display", "none");
      const i = f.get("i");
      const lines = [`${spots.ids[i]}`, `array row ${spots.arrayRow[i]}, col ${spots.arrayCol[i]}`];
      for (const g of Object.keys(perGene)) lines.push(`${g}: ${perGene[g][spots.ids[i]] || 0}`);
      const props = types.map((t) => [t, spots.proportions[t][i]]).filter(([, v]) => v != null && v >= PRESENT).sort((a, b) => b[1] - a[1]);
      tip.style("display", "block").style("left", `${evt.pixel[0] + 12}px`).style("top", `${evt.pixel[1] + 12}px`);
      tip.selectAll("*").remove();
      for (const l of lines) tip.append("div").text(l);
      if (!props.length) return;
      const R = 45;
      const row = tip.append("div").style("display", "flex").style("gap", "8px").style("margin-top", "4px");
      const svg = row.append("svg").attr("data-testid", "sjpp-visium-pie").attr("width", 2 * R).attr("height", 2 * R).style("flex", "none");
      const paths = pieSlices(
        props.map((p) => p[1]),
        R
      );
      props.forEach(
        ([t, v], k) => svg.append("path").attr("d", paths[k]).attr("fill", `rgb(${typeRgb[t]})`).attr("stroke", "white").attr("stroke-width", 0.5).append("title").text(`${t}: ${(v * 100).toFixed(1)}%`)
      );
      const key = row.append("div");
      for (const [t, v] of props) {
        const r = key.append("div");
        r.append("span").style("display", "inline-block").style("width", "10px").style("height", "10px").style("margin-right", "4px").style("background", `rgb(${typeRgb[t]})`);
        r.append("span").text(`${t} ${(v * 100).toFixed(1)}%`);
      }
    });
  } catch (e) {
    loading.remove();
    sayerror(holder, `Error loading spatial sample: ${e?.message || e}`);
  }
}
export {
  PRESENT,
  clampOpacity,
  dominantType,
  init,
  maxOverSpots,
  pieSlices,
  shadeColor,
  spotMark,
  unknownTypes
};
//# sourceMappingURL=visium.direct-E25UGETS.js.map
