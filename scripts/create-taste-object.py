"""Create the HET Experience Totem: a small procedural 3D art study.

Run with:
  blender --background --python scripts/create-taste-object.py -- --output-dir website/models

The object is an illustrative design artifact, not an engineered or manufacturable part.
"""
import argparse
import math
import os
import sys

import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
parser = argparse.ArgumentParser()
parser.add_argument("--output-dir", default="website/models")
args = parser.parse_args(argv)
out_dir = os.path.abspath(args.output_dir)
os.makedirs(out_dir, exist_ok=True)

# Reset the scene.
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for block in bpy.data.materials:
    bpy.data.materials.remove(block)

scene = bpy.context.scene
scene.render.engine = "BLENDER_EEVEE"
scene.render.resolution_x = 1200
scene.render.resolution_y = 1200
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "JPEG"
scene.render.image_settings.color_mode = "RGB"
scene.render.image_settings.quality = 88
scene.render.film_transparent = False
scene.render.filepath = os.path.join(out_dir, "..", "assets", "taste-totem-render.jpg")
scene.render.image_settings.color_depth = "8"

try:
    scene.eevee.taa_render_samples = 96
except Exception:
    pass

def make_material(name, color, metallic=0.0, roughness=0.35, transmission=0.0, emission=0.0):
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*color, 1.0)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1.0)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    if "Transmission Weight" in shader.inputs:
        shader.inputs["Transmission Weight"].default_value = transmission
    if emission:
        shader.inputs["Emission Color"].default_value = (*color, 1.0)
        shader.inputs["Emission Strength"].default_value = emission
    return material

coral = make_material("01 • Fired coral enamel", (0.72, 0.16, 0.10), 0.42, 0.23)
ivory = make_material("02 • Warm porcelain", (0.86, 0.79, 0.66), 0.18, 0.22)
gold = make_material("03 • Brushed champagne brass", (0.68, 0.42, 0.16), 0.82, 0.24)
jade = make_material("04 • Deep botanical green", (0.09, 0.30, 0.24), 0.46, 0.26)
glow = make_material("05 • Luminous center", (1.0, 0.56, 0.24), 0.18, 0.18, 0.0, 1.1)
dark = make_material("Studio • Charcoal", (0.025, 0.032, 0.029), 0.18, 0.34)

asset_objects = []

def track(obj, material=None):
    if material:
        obj.data.materials.append(material)
    asset_objects.append(obj)
    return obj

def smooth(obj):
    if obj.type == "MESH":
        for face in obj.data.polygons:
            face.use_smooth = True
    return obj

def cylinder(name, radius, depth, z, material, bevel=0.04):
    bpy.ops.mesh.primitive_cylinder_add(vertices=128, radius=radius, depth=depth, location=(0, 0, z))
    obj = bpy.context.object
    obj.name = name
    track(obj, material)
    smooth(obj)
    if bevel:
        mod = obj.modifiers.new("Soft machined edges", "BEVEL")
        mod.width = bevel
        mod.segments = 4
        obj.modifiers.new("Weighted corner normals", "WEIGHTED_NORMAL")
    return obj

def sphere(name, radius, location, material, scale=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=radius, location=location)
    obj = bpy.context.object
    obj.name = name
    if scale:
        obj.scale = scale
    track(obj, material)
    smooth(obj)
    return obj

def torus(name, major, minor, z, material):
    bpy.ops.mesh.primitive_torus_add(
        major_segments=128, minor_segments=24,
        major_radius=major, minor_radius=minor, location=(0, 0, z)
    )
    obj = bpy.context.object
    obj.name = name
    track(obj, material)
    smooth(obj)
    return obj

def ribbon(name, phase, material, radius_scale=1.0):
    curve = bpy.data.curves.new(name + " path", "CURVE")
    curve.dimensions = "3D"
    curve.resolution_u = 24
    curve.bevel_depth = 0.067
    curve.bevel_resolution = 6
    spline = curve.splines.new("BEZIER")
    count = 32
    spline.bezier_points.add(count - 1)
    for i, point in enumerate(spline.bezier_points):
        t = (i / count) * math.tau
        radius = radius_scale * (1.0 + 0.10 * math.cos(3 * t + phase))
        angle = t + phase * 0.42
        point.co = (
            radius * math.cos(angle),
            0.78 * radius * math.sin(angle),
            1.03 + 0.34 * math.sin(2 * t + phase) + 0.13 * math.cos(3 * t + phase)
        )
        point.handle_left_type = "AUTO"
        point.handle_right_type = "AUTO"
    spline.use_cyclic_u = True
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    track(obj, material)
    return obj

# A grounded, tactile base.
cylinder("Foundation • dark ceramic", 1.22, 0.17, 0.095, dark, 0.055)
cylinder("Inlay • champagne brass", 1.14, 0.045, 0.198, gold, 0.018)
cylinder("Top plate • porcelain", 1.02, 0.075, 0.252, ivory, 0.028)
torus("Floating rim • brass", 1.18, 0.024, 0.205, gold)

# Three independent loops cross around a lit center: clarity, warmth, and curiosity.
ribbon("Ribbon I • warm invitation", 0.15, coral, 1.0)
ribbon("Ribbon II • quiet clarity", 2.25, ivory, 0.94)
ribbon("Ribbon III • living curiosity", 4.25, jade, 0.91)

sphere("Core • warm light", 0.39, (0, 0, 1.04), glow)
sphere("Accent • small brass note", 0.095, (0.98, -0.50, 0.61), gold)
sphere("Accent • porcelain note", 0.075, (-0.84, 0.31, 1.57), ivory)
sphere("Accent • coral note", 0.065, (0.29, 0.72, 1.78), coral)

# Studio floor is render-only and excluded from the exported model.
floor_mat = make_material("Backdrop • warm charcoal", (0.024, 0.029, 0.026), 0.10, 0.52)
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -0.012))
floor = bpy.context.object
floor.name = "Studio floor (render only)"
floor.data.materials.append(floor_mat)

def point_at(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()

bpy.ops.object.camera_add(location=(4.2, -6.4, 3.75))
camera = bpy.context.object
camera.name = "Studio camera"
camera.data.type = "ORTHO"
camera.data.ortho_scale = 4.15
point_at(camera, (0, 0, 0.95))
scene.camera = camera

def area_light(name, location, power, color, size):
    bpy.ops.object.light_add(type="AREA", location=location)
    light = bpy.context.object
    light.name = name
    light.data.energy = power
    light.data.color = color
    light.data.shape = "DISK"
    light.data.size = size
    point_at(light, (0, 0, 0.85))

area_light("Key • broad softbox", (3.7, -4.0, 5.5), 1050, (1.0, 0.76, 0.56), 4.0)
area_light("Fill • cool bounce", (-4.0, -1.2, 2.9), 850, (0.58, 0.78, 0.72), 3.2)
area_light("Rim • warm edge", (0.6, 4.0, 4.5), 1250, (1.0, 0.47, 0.27), 2.6)

world = bpy.data.worlds.new("Studio World") if not bpy.data.worlds else bpy.data.worlds[0]
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.035, 0.042, 0.038, 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.35

# Color management and render.
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.render.filepath = os.path.abspath(scene.render.filepath)
os.makedirs(os.path.dirname(scene.render.filepath), exist_ok=True)
bpy.ops.render.render(write_still=True)

# Export only the asset geometry, not camera, lights, or render floor.
bpy.ops.object.select_all(action="DESELECT")
for obj in asset_objects:
    obj.select_set(True)
bpy.context.view_layer.objects.active = asset_objects[0]
glb_path = os.path.join(out_dir, "experience-totem.glb")
bpy.ops.export_scene.gltf(
    filepath=glb_path,
    export_format="GLB",
    use_selection=True,
    export_apply=True,
    export_draco_mesh_compression_enable=True,
    export_draco_mesh_compression_level=6
)

blend_path = os.path.join(out_dir, "experience-totem.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("Created GLB:", glb_path)
print("Created render:", scene.render.filepath)
print("Created Blender source:", blend_path)
