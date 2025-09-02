import { ExtrudeGeometry } from 'three';

/**
 * TextGeometry extends ExtrudeGeometry to create 3D text shapes.
 *
 * @param {string} text - The text string to generate geometry for.
 * @param {Object} parameters - Configuration parameters.
 * @param {THREE.Font} parameters.font - The font to use (required).
 * @param {number} [parameters.size=100] - Font size.
 * @param {number} [parameters.height=45] - Thickness to extrude text.
 * @param {number} [parameters.curveSegments=12] - Number of points on curves.
 * @param {boolean} [parameters.bevelEnabled=false] - Enable bevel.
 * @param {number} [parameters.bevelThickness=10] - Bevel thickness.
 * @param {number} [parameters.bevelSize=8] - Bevel size.
 * @param {number} [parameters.bevelOffset=0] - Bevel offset.
 * @param {number} [parameters.bevelSegments=3] - Number of bevel segments.
 */
class TextGeometry extends ExtrudeGeometry {

  constructor(text, parameters = {}) {

    const font = parameters.font;

    if (!font || typeof font.generateShapes !== 'function') {
      console.warn('TextGeometry: font parameter is required and must be a THREE.Font instance.');
      super(); // fallback to empty geometry
      this.type = 'TextGeometry';
      return;
    }

    // Set default parameters if not provided
    const size = parameters.size !== undefined ? parameters.size : 100;
    const height = parameters.height !== undefined ? parameters.height : 50;
    const curveSegments = parameters.curveSegments !== undefined ? parameters.curveSegments : 12;
    const bevelEnabled = parameters.bevelEnabled !== undefined ? parameters.bevelEnabled : false;
    const bevelThickness = parameters.bevelThickness !== undefined ? parameters.bevelThickness : 10;
    const bevelSize = parameters.bevelSize !== undefined ? parameters.bevelSize : 8;
    const bevelOffset = parameters.bevelOffset !== undefined ? parameters.bevelOffset : 0;
    const bevelSegments = parameters.bevelSegments !== undefined ? parameters.bevelSegments : 3;

    // Generate shapes from font
    const shapes = font.generateShapes(text, size);

    // Prepare extrude settings
    const extrudeSettings = {
      depth: height,
      bevelEnabled: bevelEnabled,
      bevelThickness: bevelThickness,
      bevelSize: bevelSize,
      bevelOffset: bevelOffset,
      bevelSegments: bevelSegments,
      curveSegments: curveSegments
    };

    super(shapes, extrudeSettings);

    this.type = 'TextGeometry';
  }
}

export { TextGeometry };