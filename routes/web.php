<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/activities', fn () => Inertia::render('PortalPage', ['page' => 'activities']))->name('activities');
Route::get('/discover', fn () => Inertia::render('PortalPage', ['page' => 'discover']))->name('discover');
Route::get('/resources', fn () => Inertia::render('PortalPage', ['page' => 'resources']))->name('resources');
Route::get('/parental-guidance', fn () => Inertia::render('PortalPage', ['page' => 'parental']))->name('parental-guidance');
Route::get('/partners', fn () => Inertia::render('PortalPage', ['page' => 'partners']))->name('partners');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

//require __DIR__.'/auth.php';
